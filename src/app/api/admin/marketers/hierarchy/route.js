import { NextResponse } from 'next/server';
import { db } from '@/db';
import { marketers } from '@/db/schema';
import { eq, or, and, ne } from 'drizzle-orm';
import { auth } from '@/auth';

export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const directorId = searchParams.get('directorId');

    if (!directorId) {
      return NextResponse.json({ message: 'Director ID is required.' }, { status: 400 });
    }

    const { role, id: sessionId } = session.user;

    // Admin and mdirector can view any hierarchy.
    // m_manager and marketing roles can only view their own hierarchy.
    if (role !== 'admin' && role !== 'mdirector') {
      let marketerProfile = null;
      if (role === 'marketing') {
        [marketerProfile] = await db
          .select()
          .from(marketers)
          .where(
            and(
              eq(marketers.userId, sessionId),
              or(eq(marketers.role, 'marketing'), eq(marketers.role, 'mdirector'))
            )
          )
          .limit(1);
      } else if (role === 'm_manager') {
        [marketerProfile] = await db
          .select()
          .from(marketers)
          .where(eq(marketers.id, sessionId))
          .limit(1);
      }

      if (!marketerProfile || marketerProfile.id !== directorId) {
        return NextResponse.json({ message: 'Unauthorized access to this hierarchy.' }, { status: 403 });
      }
    }

    // 1. Fetch Director profile
    const [director] = await db
      .select()
      .from(marketers)
      .where(eq(marketers.id, directorId))
      .limit(1);

    if (!director) {
      return NextResponse.json({ message: 'Director not found.' }, { status: 404 });
    }

    // 2. Fetch all members reporting directly to this Director, excluding the director themself
    const allSubordinates = await db
      .select()
      .from(marketers)
      .where(
        and(
          or(
            eq(marketers.parentId, directorId),
            eq(marketers.mmid, directorId)
          ),
          ne(marketers.id, directorId)
        )
      );

    // Separate into managers and direct executives (ensuring a manager is never counted as a direct executive)
    const managers = allSubordinates.filter(m => m.role === 'm_manager');
    const directExecutives = allSubordinates.filter(
      m => m.role === 'm_executive' && m.id !== directorId
    );

    // 3. For each manager, fetch their nested executives if any exist
    const managersWithExecs = await Promise.all(
      managers.map(async (mgr) => {
        const mgrExecutives = await db
          .select()
          .from(marketers)
          .where(
            and(
              or(
                eq(marketers.parentId, mgr.id),
                eq(marketers.mmid, mgr.id)
              ),
              ne(marketers.id, mgr.id)
            )
          );
        return {
          ...mgr,
          executives: mgrExecutives
            .filter(e => e.role === 'm_executive')
            .map(({ passwordHash, ...rest }) => rest),
        };
      })
    );

    return NextResponse.json({
      director: { ...director, passwordHash: undefined },
      managers: managersWithExecs,
      executives: directExecutives.map(({ passwordHash, ...rest }) => rest),
    }, { status: 200 });

  } catch (error) {
    console.error('Error fetching hierarchy:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
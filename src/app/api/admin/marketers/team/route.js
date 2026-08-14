// src/app/api/admin/marketers/team/route.js
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { db } from '@/db';
import { users, marketers } from '@/db/schema';
import { eq, or } from 'drizzle-orm';
import { auth } from '@/auth';

export async function GET(request) {
  const session = await auth();
  if (!session || (session.user.role !== 'admin' && session.user.role !== 'mdirector')) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const parentId = searchParams.get('parentId') || searchParams.get('directorId');

    if (!parentId) {
      return NextResponse.json({ message: 'Parent ID or Director ID is required.' }, { status: 400 });
    }

    // Fetch team members matching either parentId or legacy mmid
    const teamMembers = await db
      .select()
      .from(marketers)
      .where(
        or(
          eq(marketers.parentId, parentId),
          eq(marketers.mmid, parentId)
        )
      );

    // Sanitize passwords out
    const sanitizedTeam = teamMembers.map(({ passwordHash, ...rest }) => rest);

    return NextResponse.json({ team: sanitizedTeam }, { status: 200 });
  } catch (error) {
    console.error('Error fetching team members:', error);
    return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  const session = await auth();
  if (!session || (session.user.role !== 'admin' && session.user.role !== 'mdirector')) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
  }

  try {
    const body = await request.json();
    const name = body.name?.trim();
    const email = body.email?.trim().toLowerCase();
    const password = body.password;
    const role = body.role; // 'm_manager' or 'm_executive'
    const parentId = body.parentId; // ID of the Director or Manager they report to
    const profitSharingPercentage = body.profitSharingPercentage;
    const profilePicture = body.profilePicture?.trim() ? body.profilePicture.trim() : null;
    const upiId = body.upiId?.trim() ? body.upiId.trim() : null;
    const phone = body.phone?.trim() ? body.phone.trim() : null;

    if (!name || !email || !password || !role || !parentId) {
      return NextResponse.json({ message: 'Name, email, password, role, and parentId are required.' }, { status: 400 });
    }

    if (!['m_manager', 'm_executive'].includes(role)) {
      return NextResponse.json({ message: 'Invalid role specified.' }, { status: 400 });
    }

    if (phone && !/^\d{10}$/.test(phone)) {
      return NextResponse.json({ message: 'Phone number must be exactly 10 digits and contain only numbers.' }, { status: 400 });
    }

    const profitShare = parseFloat(profitSharingPercentage);
    if (isNaN(profitShare) || profitShare < 0 || profitShare > 80) {
      return NextResponse.json(
        { message: 'Profit sharing percentage must be valid.' },
        { status: 400 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newId = crypto.randomUUID();

    const newMember = await db.transaction(async (tx) => {
      // 1. Insert into "users" table
      const [insertedUser] = await tx
        .insert(users)
        .values({
          name,
          email,
          passwordHash,
          role: 'marketing',
          onboarded: true,
        })
        .returning({ id: users.id });

      // 2. Insert into "marketers" table with both parentId and legacy fields support
      const [insertedMarketer] = await tx
        .insert(marketers)
        .values({
          id: newId,
          userId: insertedUser.id,
          name,
          email,
          passwordHash,
          role,
          parentId,
          mmid: role === 'm_manager' ? newId : parentId, // support legacy compatibility mapping
          meid: role === 'm_executive' ? newId : null,
          onboarded: true,
          profitSharingPercentage: profitShare,
          upiId,
          phone,
          profilePicture,
        })
        .returning({
          id: marketers.id,
          userId: marketers.userId,
          name: marketers.name,
          email: marketers.email,
          profilePicture: marketers.profilePicture,
          onboarded: marketers.onboarded,
          role: marketers.role,
          parentId: marketers.parentId,
          profitSharingPercentage: marketers.profitSharingPercentage,
          upiId: marketers.upiId,
          phone: marketers.phone,
          createdAt: marketers.createdAt,
        });

      return insertedMarketer;
    });

    return NextResponse.json(
      { message: 'Team member created successfully', marketer: newMember },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating team member:', error);
    if (error.code === '23505') {
      return NextResponse.json({ message: 'A user with this email already exists.' }, { status: 409 });
    }
    return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(request) {
  const session = await auth();
  if (!session || (session.user.role !== 'admin' && session.user.role !== 'mdirector')) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
  }

  try {
    const body = await request.json();
    const id = body.id;
    const name = body.name?.trim();
    const email = body.email?.trim().toLowerCase();
    const profitSharingPercentage = body.profitSharingPercentage;
    const profilePicture = body.profilePicture?.trim() ? body.profilePicture.trim() : null;
    const upiId = body.upiId?.trim() ? body.upiId.trim() : null;
    const phone = body.phone?.trim() ? body.phone.trim() : null;
    const password = body.password;

    if (!id || !name || !email) {
      return NextResponse.json({ message: 'ID, name, and email are required.' }, { status: 400 });
    }

    if (phone && !/^\d{10}$/.test(phone)) {
      return NextResponse.json({ message: 'Phone number must be exactly 10 digits and contain only numbers.' }, { status: 400 });
    }

    const profitShare = parseFloat(profitSharingPercentage);
    if (isNaN(profitShare) || profitShare < 0 || profitShare > 80) {
      return NextResponse.json(
        { message: 'Profit sharing percentage must be valid.' },
        { status: 400 }
      );
    }

    const updatedMember = await db.transaction(async (tx) => {
      const [existingMarketer] = await tx
        .select({ userId: marketers.userId })
        .from(marketers)
        .where(eq(marketers.id, id));

      if (!existingMarketer) {
        throw new Error('MARKETER_NOT_FOUND');
      }

      const userUpdateData = { name, email, updatedAt: new Date() };
      let updatedPasswordHash = null;
      if (password) {
        updatedPasswordHash = await bcrypt.hash(password, 10);
        userUpdateData.passwordHash = updatedPasswordHash;
      }

      if (existingMarketer.userId) {
        await tx
          .update(users)
          .set(userUpdateData)
          .where(eq(users.id, existingMarketer.userId));
      }

      const marketerUpdateData = {
        name,
        email,
        profitSharingPercentage: profitShare,
        upiId,
        phone,
        profilePicture,
        updatedAt: new Date(),
      };
      if (updatedPasswordHash) {
        marketerUpdateData.passwordHash = updatedPasswordHash;
      }

      const [updated] = await tx
        .update(marketers)
        .set(marketerUpdateData)
        .where(eq(marketers.id, id))
        .returning({
          id: marketers.id,
          userId: marketers.userId,
          name: marketers.name,
          email: marketers.email,
          profilePicture: marketers.profilePicture,
          onboarded: marketers.onboarded,
          role: marketers.role,
          parentId: marketers.parentId,
          profitSharingPercentage: marketers.profitSharingPercentage,
          upiId: marketers.upiId,
          phone: marketers.phone,
          createdAt: marketers.createdAt,
        });

      return updated;
    });

    return NextResponse.json(
      { message: 'Team member updated successfully', marketer: updatedMember },
      { status: 200 }
    );
  } catch (error) {
    if (error.message === 'MARKETER_NOT_FOUND') {
      return NextResponse.json({ message: 'Marketer not found.' }, { status: 404 });
    }
    console.error('Error updating team member:', error);
    if (error.code === '23505') {
      return NextResponse.json({ message: 'A user with this email already exists.' }, { status: 409 });
    }
    return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request) {
  const session = await auth();
  if (!session || (session.user.role !== 'admin' && session.user.role !== 'mdirector')) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ message: 'Team member ID is required.' }, { status: 400 });
    }

    // Check if this member has subordinate children
    const children = await db
      .select({ id: marketers.id })
      .from(marketers)
      .where(
        or(
          eq(marketers.parentId, id),
          eq(marketers.mmid, id)
        )
      );

    if (children.length > 0) {
      return NextResponse.json(
        { message: 'Cannot delete team member. This member has subordinates assigned to them.' },
        { status: 400 }
      );
    }

    await db.transaction(async (tx) => {
      const [marketerRecord] = await tx
        .select({ userId: marketers.userId })
        .from(marketers)
        .where(eq(marketers.id, id));

      if (!marketerRecord) {
        throw new Error('MARKETER_NOT_FOUND');
      }

      await tx.delete(marketers).where(eq(marketers.id, id));

      if (marketerRecord.userId) {
        await tx.delete(users).where(eq(users.id, marketerRecord.userId));
      }
    });

    return NextResponse.json({ message: 'Team member deleted successfully' }, { status: 200 });
  } catch (error) {
    if (error.message === 'MARKETER_NOT_FOUND') {
      return NextResponse.json({ message: 'Marketer not found.' }, { status: 404 });
    }

    console.error('Failed to delete team member:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
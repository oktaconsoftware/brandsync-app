// import { NextResponse } from 'next/server';
// import { Pool } from 'pg';
// import bcrypt from 'bcryptjs';

// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL || process.env.POSTGRES_URL,
// });

// export async function GET() {
//   try {
//     const client = await pool.connect();
//     // Use SQL aliases to match the frontend camelCase expectations
//     const result = await client.query(`
//       SELECT 
//         id,
//         user_id AS "userId",
//         name,
//         email,
//         profile_picture AS "profilePicture",
//         onboarded,
//         role,
//         profit_sharing_percentage AS "profitSharingPercentage",
//         created_at AS "createdAt"
//       FROM marketers 
//       ORDER BY created_at DESC
//     `);
//     client.release();
//     return NextResponse.json({ marketers: result.rows }, { status: 200 });
//   } catch (error) {
//     console.error('Failed to fetch marketers:', error);
//     return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
//   }
// }

// export async function POST(request) {
//   const client = await pool.connect();
//   try {
//     const { name, email, password, profitSharingPercentage, profilePicture, role } = await request.json();

//     if (!name || !email || !password) {
//       return NextResponse.json({ message: 'Name, email, and password are required.' }, { status: 400 });
//     }

//     // Validate Profit Sharing Percentage range (5% - 80%)
//     const profitShare = parseFloat(profitSharingPercentage);
//     if (isNaN(profitShare) || profitShare < 5 || profitShare > 80) {
//       return NextResponse.json(
//         { message: 'Profit sharing percentage must be between 5% and 80%.' },
//         { status: 400 }
//       );
//     }

//     const passwordHash = await bcrypt.hash(password, 10);

//     await client.query('BEGIN');

//     // 1. Insert into the "user" table first & capture the generated id
//     const userResult = await client.query(`
//       INSERT INTO "user" (
//         "id", 
//         "name", 
//         "email", 
//         "password_hash", 
//         "role", 
//         "onboarded", 
//         "created_at"
//       ) VALUES (
//         gen_random_uuid(), 
//         $1, 
//         $2, 
//         $3, 
//         $4, 
//         true, 
//         NOW()
//       ) RETURNING id;
//     `, [name, email, passwordHash, role || 'marketing']);

//     const userId = userResult.rows[0].id;

//     // 2. Insert into the "marketers" table and return aliased properties
//     const marketerResult = await client.query(`
//       INSERT INTO "marketers" (
//         "id", 
//         "user_id", 
//         "name", 
//         "email", 
//         "password_hash", 
//         "role", 
//         "onboarded", 
//         "profit_sharing_percentage", 
//         "profile_picture",
//         "created_at"
//       ) VALUES (
//         gen_random_uuid(), 
//         $1, 
//         $2, 
//         $3, 
//         $4, 
//         'marketing', 
//         true, 
//         $5, 
//         $6, 
//         NOW()
//       ) 
//       RETURNING 
//         id,
//         user_id AS "userId",
//         name,
//         email,
//         profile_picture AS "profilePicture",
//         onboarded,
//         role,
//         profit_sharing_percentage AS "profitSharingPercentage",
//         created_at AS "createdAt";
//     `, [
//       userId, 
//       name, 
//       email, 
//       passwordHash, 
//       profitShare, 
//       profilePicture || null
//     ]);

//     await client.query('COMMIT');

//     return NextResponse.json(
//       { message: 'Marketer created successfully', marketer: marketerResult.rows[0] },
//       { status: 201 }
//     );
//   } catch (error) {
//     await client.query('ROLLBACK');
//     console.error('Error creating marketer:', error);
//     return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
//   } finally {
//     client.release();
//   }
// }

// export async function DELETE(request) {
//   const client = await pool.connect();
//   try {
//     const { searchParams } = new URL(request.url);
//     const id = searchParams.get('id');

//     if (!id) {
//       return NextResponse.json({ message: 'Marketer ID is required.' }, { status: 400 });
//     }

//     await client.query('DELETE FROM marketers WHERE id = $1', [id]);

//     return NextResponse.json({ message: 'Marketer deleted successfully' }, { status: 200 });
//   } catch (error) {
//     console.error('Failed to delete marketer:', error);
//     return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
//   } finally {
//     client.release();
//   }
// }


import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { db } from '@/db'; // Path to your Drizzle DB instance
import { users, marketers } from '@/db/schema'; // Path to your schema files
import { eq, desc } from 'drizzle-orm';

export async function GET() {
  try {
    const allMarketers = await db
      .select({
        id: marketers.id,
        userId: marketers.userId,
        name: marketers.name,
        email: marketers.email,
        profilePicture: marketers.profilePicture,
        onboarded: marketers.onboarded,
        role: marketers.role,
        profitSharingPercentage: marketers.profitSharingPercentage,
        upiId: marketers.upiId,
        phone: marketers.phone,
        createdAt: marketers.createdAt,
      })
      .from(marketers)
      .orderBy(desc(marketers.createdAt));

    return NextResponse.json({ marketers: allMarketers }, { status: 200 });
  } catch (error) {
    console.error('Failed to fetch marketers:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = body.name?.trim();
    const email = body.email?.trim().toLowerCase();
    const password = body.password;
    const profitSharingPercentage = body.profitSharingPercentage;
    const profilePicture = body.profilePicture?.trim() ? body.profilePicture.trim() : null;
    const upiId = body.upiId?.trim() ? body.upiId.trim() : null;
    const phone = body.phone?.trim() ? body.phone.trim() : null;

    if (!name || !email || !password) {
      return NextResponse.json({ message: 'Name, email, and password are required.' }, { status: 400 });
    }

    if (phone && !/^\d{10}$/.test(phone)) {
      return NextResponse.json({ message: 'Phone number must be exactly 10 digits and contain only numbers.' }, { status: 400 });
    }

    const profitShare = parseFloat(profitSharingPercentage);
    if (isNaN(profitShare) || profitShare < 5 || profitShare > 80) {
      return NextResponse.json(
        { message: 'Profit sharing percentage must be between 5% and 80%.' },
        { status: 400 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newMarketer = await db.transaction(async (tx) => {
      const [insertedUser] = await tx
        .insert(users)
        .values({
          name,
          email,
          passwordHash,
          role: 'marketing', // User role saved as "marketing"
          onboarded: true,
        })
        .returning({ id: users.id });

      const [insertedMarketer] = await tx
        .insert(marketers)
        .values({
          id: crypto.randomUUID(),
          userId: insertedUser.id,
          name,
          email,
          passwordHash,
          role: 'mdirector', // Marketer role saved as "mdirector"
          onboarded: true,
          profitSharingPercentage: profitShare,
           upiId: upiId,
          phone: phone,
          profilePicture: profilePicture,
        })
        .returning({
          id: marketers.id,
          userId: marketers.userId,
          name: marketers.name,
          email: marketers.email,
          profilePicture: marketers.profilePicture,
          onboarded: marketers.onboarded,
          role: marketers.role,
          profitSharingPercentage: marketers.profitSharingPercentage,
          upiId: marketers.upiId,
          phone: marketers.phone,
          createdAt: marketers.createdAt,
        });

      return insertedMarketer;
    });

    return NextResponse.json(
      { message: 'Marketer created successfully', marketer: newMarketer },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating marketer:', error);
    if (error.code === '23505') {
      return NextResponse.json({ message: 'A user with this email already exists.' }, { status: 409 });
    }
    return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const id = body.id; // Marketer ID
    const name = body.name?.trim();
    const email = body.email?.trim().toLowerCase();
    const profitSharingPercentage = body.profitSharingPercentage;
    const profilePicture = body.profilePicture?.trim() ? body.profilePicture.trim() : null;
    const upiId = body.upiId?.trim() ? body.upiId.trim() : null;
    const phone = body.phone?.trim() ? body.phone.trim() : null;
    const password = body.password; // Optional password update

    if (!id || !name || !email) {
      return NextResponse.json({ message: 'ID, name, and email are required.' }, { status: 400 });
    }

    if (phone && !/^\d{10}$/.test(phone)) {
      return NextResponse.json({ message: 'Phone number must be exactly 10 digits and contain only numbers.' }, { status: 400 });
    }

    const profitShare = parseFloat(profitSharingPercentage);
    if (isNaN(profitShare) || profitShare < 5 || profitShare > 80) {
      return NextResponse.json(
        { message: 'Profit sharing percentage must be between 5% and 80%.' },
        { status: 400 }
      );
    }

    const updatedMarketer = await db.transaction(async (tx) => {
      // 1. Fetch current marketer to get userId
      const [existingMarketer] = await tx
        .select({ userId: marketers.userId })
        .from(marketers)
        .where(eq(marketers.id, id));

      if (!existingMarketer) {
        throw new Error('MARKETER_NOT_FOUND');
      }

      // Prepare user update data
      const userUpdateData = { name, email, updatedAt: new Date() };
      if (password) {
        userUpdateData.passwordHash = await bcrypt.hash(password, 10);
      }

      // 2. Update users table
      if (existingMarketer.userId) {
        await tx
          .update(users)
          .set(userUpdateData)
          .where(eq(users.id, existingMarketer.userId));
      }

      // Prepare marketer update data
      const marketerUpdateData = {
        name,
        email,
        profitSharingPercentage: profitShare,
        upiId,
        phone,
        profilePicture,
        updatedAt: new Date(),
      };
      if (password) {
        marketerUpdateData.passwordHash = userUpdateData.passwordHash;
      }

      // 3. Update marketers table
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
          profitSharingPercentage: marketers.profitSharingPercentage,
          upiId: marketers.upiId,
          phone: marketers.phone,
          createdAt: marketers.createdAt,
        });

      return updated;
    });

    return NextResponse.json(
      { message: 'Marketer updated successfully', marketer: updatedMarketer },
      { status: 200 }
    );
  } catch (error) {
    if (error.message === 'MARKETER_NOT_FOUND') {
      return NextResponse.json({ message: 'Marketer not found.' }, { status: 404 });
    }
    console.error('Error updating marketer:', error);
    if (error.code === '23505') {
      return NextResponse.json({ message: 'A user with this email already exists.' }, { status: 409 });
    }
    return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ message: 'Marketer ID is required.' }, { status: 400 });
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

    return NextResponse.json({ message: 'Marketer and user deleted successfully' }, { status: 200 });
  } catch (error) {
    if (error.message === 'MARKETER_NOT_FOUND') {
      return NextResponse.json({ message: 'Marketer not found.' }, { status: 404 });
    }

    console.error('Failed to delete marketer and user:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
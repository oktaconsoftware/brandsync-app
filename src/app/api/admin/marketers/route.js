import { NextResponse } from 'next/server';
import { Pool } from 'pg';
import bcrypt from 'bcryptjs';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || process.env.POSTGRES_URL,
});

export async function GET() {
  try {
    const client = await pool.connect();
    // Use SQL aliases to match the frontend camelCase expectations
    const result = await client.query(`
      SELECT 
        id,
        user_id AS "userId",
        name,
        email,
        profile_picture AS "profilePicture",
        onboarded,
        role,
        profit_sharing_percentage AS "profitSharingPercentage",
        created_at AS "createdAt"
      FROM marketers 
      ORDER BY created_at DESC
    `);
    client.release();
    return NextResponse.json({ marketers: result.rows }, { status: 200 });
  } catch (error) {
    console.error('Failed to fetch marketers:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  const client = await pool.connect();
  try {
    const { name, email, password, profitSharingPercentage, profilePicture, role } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json({ message: 'Name, email, and password are required.' }, { status: 400 });
    }

    // Validate Profit Sharing Percentage range (5% - 80%)
    const profitShare = parseFloat(profitSharingPercentage);
    if (isNaN(profitShare) || profitShare < 5 || profitShare > 80) {
      return NextResponse.json(
        { message: 'Profit sharing percentage must be between 5% and 80%.' },
        { status: 400 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    await client.query('BEGIN');

    // 1. Insert into the "user" table first & capture the generated id
    const userResult = await client.query(`
      INSERT INTO "user" (
        "id", 
        "name", 
        "email", 
        "password_hash", 
        "role", 
        "onboarded", 
        "created_at"
      ) VALUES (
        gen_random_uuid(), 
        $1, 
        $2, 
        $3, 
        $4, 
        true, 
        NOW()
      ) RETURNING id;
    `, [name, email, passwordHash, role || 'MARKETING']);

    const userId = userResult.rows[0].id;

    // 2. Insert into the "marketers" table and return aliased properties
    const marketerResult = await client.query(`
      INSERT INTO "marketers" (
        "id", 
        "user_id", 
        "name", 
        "email", 
        "password_hash", 
        "role", 
        "onboarded", 
        "profit_sharing_percentage", 
        "profile_picture",
        "created_at"
      ) VALUES (
        gen_random_uuid(), 
        $1, 
        $2, 
        $3, 
        $4, 
        'MARKETER', 
        true, 
        $5, 
        $6, 
        NOW()
      ) 
      RETURNING 
        id,
        user_id AS "userId",
        name,
        email,
        profile_picture AS "profilePicture",
        onboarded,
        role,
        profit_sharing_percentage AS "profitSharingPercentage",
        created_at AS "createdAt";
    `, [
      userId, 
      name, 
      email, 
      passwordHash, 
      profitShare, 
      profilePicture || null
    ]);

    await client.query('COMMIT');

    return NextResponse.json(
      { message: 'Marketer created successfully', marketer: marketerResult.rows[0] },
      { status: 201 }
    );
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error creating marketer:', error);
    return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
  } finally {
    client.release();
  }
}

export async function DELETE(request) {
  const client = await pool.connect();
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ message: 'Marketer ID is required.' }, { status: 400 });
    }

    await client.query('DELETE FROM marketers WHERE id = $1', [id]);

    return NextResponse.json({ message: 'Marketer deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Failed to delete marketer:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  } finally {
    client.release();
  }
}
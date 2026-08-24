import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";

// ⚠️ UPDATE THESE IMPORTS TO MATCH YOUR PROJECT FOLDER STRUCTURE
import { db } from "@/db"; 
import { categories, subcategories } from "@/db/schema"; 

export async function GET() {
  try {
    // 1. Fetch all active categories
    const allCategories = await db
      .select()
      .from(categories)
      .where(eq(categories.isActive, true));

    // 2. Fetch all active subcategories
    const allSubcategories = await db
      .select()
      .from(subcategories)
      .where(eq(subcategories.isActive, true));

    // 3. Send them back to the frontend form
    return NextResponse.json({
      categories: allCategories,
      subcategories: allSubcategories,
    });
    
  } catch (error) {
    console.error("Error fetching taxonomy:", error);
    return NextResponse.json(
      { error: "Failed to load categories from database" },
      { status: 500 }
    );
  }
}
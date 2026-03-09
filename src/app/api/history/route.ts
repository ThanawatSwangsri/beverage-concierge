import { NextResponse } from "next/server";
import { getDb } from "@/services/db";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const db = await getDb();
    
    const history = await db.all(
      "SELECT * FROM RecommendationHistory WHERE selectedMenu IS NOT NULL ORDER BY createdAt DESC LIMIT 10"
    );

    return NextResponse.json(history);
  } catch (error) {
    console.error("API Error - /api/history:", error);
    return NextResponse.json({ error: "Failed to fetch history" }, { status: 500 });
  }
}

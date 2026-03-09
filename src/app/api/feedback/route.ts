import { NextResponse } from "next/server";
import { getDb } from "@/services/db";

export async function POST(req: Request) {
  try {
    const { id, feedback } = await req.json();
    
    if (!id || !feedback) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const db = await getDb();
    
    await db.run(
      "UPDATE RecommendationHistory SET feedback = ? WHERE id = ?",
      [feedback, id]
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("API Error - /api/feedback:", error);
    return NextResponse.json({ error: "Failed to save feedback" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { getDb } from "@/services/db";
import { generateRecommendations } from "@/services/recommendationEngine";

export async function POST(req: Request) {
  try {
    const preferences = await req.json();
    const results = generateRecommendations(preferences);
    
    const db = await getDb();
    const id = Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
    
    await db.run(
      "INSERT INTO RecommendationHistory (id, selectedPreferences, recommendedResults) VALUES (?, ?, ?)",
      [id, JSON.stringify(preferences), JSON.stringify(results)]
    );

    return NextResponse.json({ id, recommendations: results });
  } catch (error) {
    console.error("API Error - /api/recommend:", error);
    return NextResponse.json({ error: "Failed to generate recommendations" }, { status: 500 });
  }
}

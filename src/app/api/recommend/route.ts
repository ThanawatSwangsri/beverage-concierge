import { NextResponse } from "next/server";
import { prisma } from "@/services/db";
import { generateRecommendations } from "@/services/recommendationEngine";
import { generateExplanations } from "@/services/groqService";

export async function POST(req: Request) {
  try {
    const preferences = await req.json();
    let results = generateRecommendations(preferences);

    // Call AI layer
    const aiExplanations = await generateExplanations(preferences, results);
    let friendlySummary = "นี่คือเมนูที่เราคัดสรรมาเพื่อคุณโดยเฉพาะ!";

    if (aiExplanations && aiExplanations.items) {
      friendlySummary = aiExplanations.friendlySummary || friendlySummary;
      // Merge AI reasons with deterministic results
      results = results.map(r => {
        const aiMatch = aiExplanations.items.find((item: any) => item.id === r.beverage.id);
        if (aiMatch && aiMatch.aiReason) {
          return { ...r, reason: aiMatch.aiReason }; // Override with AI reason
        }
        return r;
      });
    }

    const payloadToSave = {
      friendlySummary,
      results
    };

    const id = Date.now().toString(36) + Math.random().toString(36).substr(2, 5);

    await prisma.recommendationHistory.create({
      data: {
        id,
        selectedPreferences: JSON.stringify(preferences),
        recommendedResults: JSON.stringify(payloadToSave)
      }
    });

    return NextResponse.json({ id, friendlySummary, recommendations: results });
  } catch (error) {
    console.error("API Error - /api/recommend:", error);
    return NextResponse.json({ error: "Failed to generate recommendations" }, { status: 500 });
  }
}

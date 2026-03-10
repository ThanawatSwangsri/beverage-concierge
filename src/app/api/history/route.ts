import { NextResponse } from "next/server";
import { prisma } from "@/services/db";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const history = await prisma.recommendationHistory.findMany({
      where: {
        selectedMenu: { not: null }
      },
      orderBy: { createdAt: 'desc' },
      take: 10
    });

    return NextResponse.json(history);
  } catch (error) {
    console.error("API Error - /api/history:", error);
    return NextResponse.json({ error: "Failed to fetch history" }, { status: 500 });
  }
}

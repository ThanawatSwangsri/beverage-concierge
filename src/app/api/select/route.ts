import { NextResponse } from "next/server";
import { prisma } from "@/services/db";

export async function POST(req: Request) {
  try {
    const { id, selectedMenu, timeTakenMs } = await req.json();

    if (!id || !selectedMenu) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await prisma.recommendationHistory.update({
      where: { id },
      data: {
        selectedMenu,
        timeTakenMs
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("API Error - /api/select:", error);
    return NextResponse.json({ error: "Failed to save selection" }, { status: 500 });
  }
}

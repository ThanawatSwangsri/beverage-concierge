import { NextResponse } from "next/server";
import { prisma } from "@/services/db";

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const category = searchParams.get("category");

        const drinks = await prisma.drinkMenu.findMany({
            where: category ? { category } : undefined,
            select: {
                id: true,
                name: true,
                category: true,
                description: true,
                imageUrl: true,
            }
        });

        return NextResponse.json(drinks);
    } catch (error) {
        console.error("API Error - /api/drinks:", error);
        return NextResponse.json({ error: "Failed to fetch drinks" }, { status: 500 });
    }
}

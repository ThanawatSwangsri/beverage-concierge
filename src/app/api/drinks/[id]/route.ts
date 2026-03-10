import { NextResponse } from "next/server";
import { prisma } from "@/services/db";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;

        const drink = await prisma.drinkMenu.findUnique({
            where: { id },
            include: {
                ingredients: {
                    include: {
                        ingredient: true
                    }
                }
            }
        });

        if (!drink) {
            return NextResponse.json({ error: "Drink not found" }, { status: 404 });
        }

        return NextResponse.json(drink);
    } catch (error) {
        console.error("API Error - /api/drinks/[id]:", error);
        return NextResponse.json({ error: "Failed to fetch drink details" }, { status: 500 });
    }
}

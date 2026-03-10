import { NextResponse } from "next/server";
import { prisma } from "@/services/db";
import { generateIngredientExplanation } from "@/services/groqService";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const decodedName = decodeURIComponent(id);

        const drink = await prisma.drinkMenu.findFirst({
            where: { name: decodedName },
            include: {
                ingredients: {
                    include: { ingredient: true }
                }
            }
        });

        if (!drink) {
            return NextResponse.json({ error: "Drink not found" }, { status: 404 });
        }

        // Prepare ingredient data for explanation
        const ingredientsList = drink.ingredients.map((di: any) => ({
            name: di.ingredient.name,
            description: di.ingredient.description
        }));

        // Call Groq layer
        const aiResult = await generateIngredientExplanation(drink.name, ingredientsList);

        // Fallback logic
        let explanation;
        if (aiResult && aiResult.explanation) {
            explanation = aiResult.explanation;
        } else {
            // Fallback text based on ingredients
            const names = ingredientsList.map((i: any) => i.name).join(' และ ');
            explanation = `เมนูนี้มีส่วนผสมหลัก ได้แก่ ${names} (คำอธิบายจาก AI ไม่พร้อมใช้งานชั่วคราว)`;
        }

        return NextResponse.json({
            menuId: drink.id,
            menuName: drink.name,
            explanation
        });

    } catch (error) {
        console.error("API Error - /api/drinks/[id]/ingredients-explanation:", error);
        return NextResponse.json({ error: "Failed to generate explanation" }, { status: 500 });
    }
}

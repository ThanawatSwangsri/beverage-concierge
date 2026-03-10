import type { Beverage } from "@/data/beverages";

interface RecommendationResult {
  beverage: Beverage;
  score: number;
  reason: string;
}

export interface AIExplanationResult {
  friendlySummary: string;
  items: {
    id: string; // The beverage ID
    aiReason: string;
  }[];
}

export async function generateExplanations(
  preferences: any,
  recommendations: RecommendationResult[]
): Promise<AIExplanationResult | null> {
  const apiKey = process.env.GROQ_API_KEY;
  const baseUrl = process.env.GROQ_BASE_URL || "https://api.groq.com/openai/v1/chat/completions";
  const model = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

  if (!apiKey) {
    console.warn("GROQ_API_KEY is missing. Falling back to deterministic logic.");
    return null;
  }

  const payload = {
    preferences: preferences,
    drinks: recommendations.map((r) => ({
      id: r.beverage.id,
      name: r.beverage.name,
      baseReason: r.reason,
    })),
  };

  const prompt = `
You are "SmartSip AI", a friendly, premium Thai beverage assistant.
The user has provided their preferences, and our rule-based system has selected 3 drinks.

User Preferences: ${JSON.stringify(payload.preferences, null, 2)}
Selected Drinks: ${JSON.stringify(payload.drinks, null, 2)}

Provide a JSON object with exactly this structure matching the 3 drinks:
{
  "friendlySummary": "A polite, encouraging Thai sentence summarizing why these drinks fit perfectly.",
  "items": [
    {
      "id": "drink ID here",
      "aiReason": "A specific, engaging 1-sentence reason in Thai explaining why this drink is chosen based on their preference."
    }
  ]
}

Ensure the output is valid JSON. Do not include markdown blocks or any other text outside the JSON object.`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000); // 8 second timeout fallback

    const response = await fetch(baseUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messages: [{ role: 'user', content: prompt }],
        model: model,
        temperature: 0.7,
        max_tokens: 500,
        response_format: { type: "json_object" }
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      console.error("Groq API responded with error:", response.status, response.statusText);
      return null; // Fallback
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (content) {
      return JSON.parse(content) as AIExplanationResult;
    }

    return null;

  } catch (error) {
    console.error("Groq generation failed, using fallback:", error);
    return null; // Fallback to deterministic logic
  }
}

export interface IngredientExplanationResult {
  explanation: string;
}

export async function generateIngredientExplanation(
  drinkName: string,
  ingredientsList: { name: string, description: string | null }[]
): Promise<IngredientExplanationResult | null> {
  const apiKey = process.env.GROQ_API_KEY;
  const baseUrl = process.env.GROQ_BASE_URL || "https://api.groq.com/openai/v1/chat/completions";
  const model = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

  if (!apiKey || apiKey === "your_groq_api_key_here") {
    console.warn("GROQ_API_KEY is missing or invalid. Falling back for ingredients.");
    return null;
  }

  const payload = {
    drink: drinkName,
    ingredients: ingredientsList
  };

  const prompt = `
You are "SmartSip AI", a friendly Thai beverage assistant.
The user wants to know the ingredients of "${payload.drink}".

Provided Ingredients Data: ${JSON.stringify(payload.ingredients, null, 2)}

Provide a JSON object with this exact structure:
{
  "explanation": "A polite, engaging 1-3 sentence Thai explanation that ONLY uses the provided ingredients data. Describe how these ingredients make up the drink. Do NOT guess or invent new ingredients."
}

Ensure the output is valid JSON. Do not include markdown blocks or any other text outside the JSON object.`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(baseUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messages: [{ role: 'user', content: prompt }],
        model: model,
        temperature: 0.3,
        max_tokens: 300,
        response_format: { type: "json_object" }
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (content) {
      return JSON.parse(content) as IngredientExplanationResult;
    }
    return null;
  } catch (error) {
    console.error("Groq generation failed for ingredients:", error);
    return null;
  }
}

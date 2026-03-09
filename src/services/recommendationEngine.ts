import { Beverage, Taste, Caffeine, DrinkType, Mood, beverages } from "@/data/beverages";

interface UserPreferences {
  tastes: Taste[];
  caffeine: Caffeine;
  types: DrinkType[];
  mood: Mood;
  milkAllergy: boolean;
}

interface RecommendationResult {
  beverage: Beverage;
  score: number;
  reason: string;
}

export function generateRecommendations(prefs: UserPreferences): RecommendationResult[] {
  // 1. Filter Guardrails
  let candidates = beverages.filter((drink) => {
    // Caffeine guardrail
    if (prefs.caffeine === "ไม่เอา" && drink.caffeine !== "none") {
      return false;
    }
    // Milk Allergy guardrail
    if (prefs.milkAllergy && drink.containsMilk) {
      return false;
    }
    return true;
  });

  // 2. Scoring System
  const scoredCandidates: RecommendationResult[] = candidates.map((drink) => {
    let score = 0;
    let reasonParts: string[] = [];

    // Match taste (+2 points per match)
    const matchedTastes = drink.taste.filter(t => prefs.tastes.includes(t));
    if (matchedTastes.length > 0) {
      score += matchedTastes.length * 2;
      reasonParts.push(`มีรสชาติ${matchedTastes.join(" และ ")}ตามที่คุณเลือก`);
    }

    // Match type (+2 points)
    if (prefs.types.includes(drink.type)) {
      score += 2;
      reasonParts.push(`เป็น${drink.type}ที่คุณชอบ`);
    }

    // Match Mood (+2 points for specific trait combos)
    if (prefs.mood === "ง่วง") {
      if (drink.caffeine === "high" || drink.taste.includes("เข้ม") || drink.type === "กาแฟ") {
        score += 2;
        reasonParts.push("ช่วยให้ตื่นตัว แก้ง่วงได้ดี");
      }
    } else if (prefs.mood === "ร้อน" || prefs.mood === "อยากสดชื่น") {
      if (drink.taste.includes("สดชื่น") || drink.taste.includes("เปรี้ยว") || drink.type === "โซดา" || drink.type === "น้ำผลไม้") {
        score += 2;
        reasonParts.push("ดื่มแล้วชื่นใจ คลายร้อนได้ดี");
      }
    } else if (prefs.mood === "ผ่อนคลาย") {
      if (drink.type === "ชา" || drink.type === "นม" || drink.taste.includes("หวานน้อย")) {
        score += 2;
        reasonParts.push("จิบเพลินๆ ช่วยให้รู้สึกผ่อนคลาย");
      }
    }

    // Caffeine matching for "ลดเวลาเลือกเมนู" (Help logic)
    if (prefs.caffeine === "น้อย") {
      score += 1;
    }

    // Generate final reason
    let reason = "";
    if (reasonParts.length > 0) {
      reason = "เมนูนี้" + reasonParts.join(" และ");
    } else {
      reason = "เมนูนี้อาจให้รสชาติแปลกใหม่ที่คุณอาจจะชอบ!";
    }

    return {
      beverage: drink,
      score,
      reason
    };
  });

  // 3. Selection: Sort by highest score, return top 3
  scoredCandidates.sort((a, b) => b.score - a.score);
  return scoredCandidates.slice(0, 3);
}

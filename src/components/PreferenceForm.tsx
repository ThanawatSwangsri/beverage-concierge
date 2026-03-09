"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Loader2, Info } from "lucide-react";
import type { Taste, Caffeine, DrinkType, Mood } from "@/data/beverages";

export default function PreferenceForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [tastes, setTastes] = useState<Taste[]>([]);
  const [caffeine, setCaffeine] = useState<Caffeine>("ได้");
  const [types, setTypes] = useState<DrinkType[]>([]);
  const [mood, setMood] = useState<Mood>("อยากสดชื่น");
  const [milkAllergy, setMilkAllergy] = useState(false);

  // KPIs tracking
  useEffect(() => {
    if (!localStorage.getItem("flowStartTime")) {
      localStorage.setItem("flowStartTime", Date.now().toString());
    }
  }, []);

  const handleTasteToggle = (t: Taste) => {
    setTastes((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
    );
  };

  const handleTypeToggle = (t: DrinkType) => {
    setTypes((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
    );
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (!localStorage.getItem("flowStartTime")) {
        localStorage.setItem("flowStartTime", Date.now().toString());
      }

      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tastes, caffeine, types, mood, milkAllergy }),
      });
      
      const data = await res.json();
      if (data.id) {
        router.push(`/results/${data.id}`);
      } else {
        alert("เกิดข้อผิดพลาดในการประมวลผลคำแนะนำ");
      }
    } catch (err) {
      console.error(err);
      alert("เกิดข้อผิดพลาด");
    } finally {
      // Don't set loading to false here so the transition is smooth
    }
  };

  const tasteOptions: Taste[] = ["หวาน", "หวานน้อย", "เข้ม", "สดชื่น", "เปรี้ยว"];
  const caffeineOptions: Caffeine[] = ["ได้", "น้อย", "ไม่เอา"];
  const typeOptions: DrinkType[] = ["กาแฟ", "ชา", "นม", "โซดา", "สมูทตี้", "น้ำผลไม้"];
  const moodOptions: Mood[] = ["ง่วง", "ร้อน", "ผ่อนคลาย", "อยากสดชื่น"];

  return (
    <div className="space-y-8">
      {/* Tastes */}
      <section>
        <h3 className="text-lg font-semibold mb-3 text-gray-800">รสชาติที่ต้องการ (เลือกได้หลายข้อ)</h3>
        <div className="flex flex-wrap gap-2">
          {tasteOptions.map((t) => (
            <button
              key={t}
              onClick={() => handleTasteToggle(t)}
              className={`px-4 py-2 rounded-full border transition-all ${
                tastes.includes(t)
                  ? "bg-blue-600 text-white border-blue-600 shadow-md"
                  : "bg-white text-gray-700 border-gray-300 hover:border-blue-400"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      {/* Caffeine */}
      <section>
        <h3 className="text-lg font-semibold mb-3 text-gray-800">คาเฟอีน</h3>
        <div className="flex flex-wrap gap-2">
          {caffeineOptions.map((c) => (
            <button
              key={c}
              onClick={() => setCaffeine(c)}
              className={`px-4 py-2 rounded-full border transition-all ${
                caffeine === c
                  ? "bg-orange-500 text-white border-orange-500 shadow-md"
                  : "bg-white text-gray-700 border-gray-300 hover:border-orange-300"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Drink Type */}
      <section>
        <h3 className="text-lg font-semibold mb-3 text-gray-800">ประเภทเครื่องดื่มที่ชอบ</h3>
        <div className="flex flex-wrap gap-2">
          {typeOptions.map((t) => (
            <button
              key={t}
              onClick={() => handleTypeToggle(t)}
              className={`px-4 py-2 rounded-full border transition-all ${
                types.includes(t)
                  ? "bg-blue-600 text-white border-blue-600 shadow-md"
                  : "bg-white text-gray-700 border-gray-300 hover:border-blue-400"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      {/* Mood */}
      <section>
        <h3 className="text-lg font-semibold mb-3 text-gray-800">อารมณ์/สถานการณ์ตอนนี้</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {moodOptions.map((m) => (
            <button
              key={m}
              onClick={() => setMood(m)}
              className={`p-3 rounded-xl border text-center transition-all ${
                mood === m
                  ? "bg-blue-50 text-blue-700 border-blue-400 font-medium ring-2 ring-blue-200"
                  : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-blue-200"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </section>

      {/* Allergies / Guardrails */}
      <section className="bg-orange-50 border border-orange-100 p-4 rounded-xl flex items-start gap-3">
        <Info className="text-orange-500 mt-0.5 shrink-0" size={20} />
        <label className="flex items-center gap-3 cursor-pointer text-gray-700 w-full">
          <input
            type="checkbox"
            checked={milkAllergy}
            onChange={(e) => setMilkAllergy(e.target.checked)}
            className="w-5 h-5 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
          />
          <span className="font-medium">ฉันแพ้นมวัว (ระบบจะตัดเมนูที่มีนมออก)</span>
        </label>
      </section>

      {/* Submit Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleSubmit}
        disabled={loading}
        className="w-full py-4 bg-gradient-to-r from-blue-700 to-blue-900 text-white rounded-2xl font-bold text-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-70 flex items-center justify-center gap-2"
      >
        {loading ? <Loader2 className="animate-spin" /> : null}
        {loading ? "กำลังค้นหาเมนูที่ใช่..." : "รับคำแนะนำ"}
      </motion.button>
    </div>
  );
}

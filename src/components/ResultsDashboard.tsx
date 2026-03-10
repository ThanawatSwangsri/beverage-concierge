"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle2, RefreshCw, ThumbsUp, ThumbsDown, Info, Coffee } from "lucide-react";
import type { Beverage } from "@/data/beverages";
import HistoryList from "./HistoryList";

interface ResultProps {
  recommendationId: string;
  results: { beverage: Beverage; score: number; reason: string }[];
  initialFeedback: string | null;
  friendlySummary?: string;
}

export default function ResultsDashboard({ recommendationId, results, initialFeedback, friendlySummary }: ResultProps) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(initialFeedback);
  const [isSelecting, setIsSelecting] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [explanations, setExplanations] = useState<Record<string, { text: string, loading: boolean }>>({});

  const toggleIngredients = async (menuName: string, id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
      return;
    }
    setExpandedId(id);

    if (!explanations[id]) {
      setExplanations(prev => ({ ...prev, [id]: { text: "", loading: true } }));
      try {
        const res = await fetch(`/api/drinks/${encodeURIComponent(menuName)}/ingredients-explanation`);
        const data = await res.json();
        setExplanations(prev => ({ ...prev, [id]: { text: data.explanation || "ไม่มีข้อมูลส่วนผสมในขณะนี้", loading: false } }));
      } catch (e) {
        setExplanations(prev => ({ ...prev, [id]: { text: "เกิดข้อผิดพลาดในการโหลดข้อมูล", loading: false } }));
      }
    }
  };

  const handleSelect = async (menuName: string, id: string) => {
    setIsSelecting(true);
    setSelectedId(id);
    try {
      // Calculate KPI
      const flowStartTime = localStorage.getItem("flowStartTime");
      const timeTakenMs = flowStartTime ? Date.now() - parseInt(flowStartTime) : null;

      await fetch("/api/select", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: recommendationId,
          selectedMenu: menuName,
          timeTakenMs
        }),
      });

      // Clear timer for next time
      localStorage.removeItem("flowStartTime");
      alert(`คุณได้เลือก: ${menuName} เรียบร้อยแล้ว!\n(ใช้เวลาในการตัดสินใจ: ${(timeTakenMs ? timeTakenMs / 1000 : 0).toFixed(1)} วินาที)`);

    } catch (e) {
      console.error(e);
      alert("เกิดข้อผิดพลาด");
    } finally {
      setIsSelecting(false);
    }
  };

  const handleFeedback = async (val: string) => {
    setFeedback(val);
    try {
      await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: recommendationId,
          feedback: val
        }),
      });
    } catch {
      // Ignore errors for now
    }
  };

  return (
    <div className="space-y-8">

      {/* Cards */}
      <div className="space-y-4">
        {results.map((r, i) => (
          <motion.div
            key={r.beverage.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            className={`p-5 rounded-2xl border-2 transition-all ${selectedId === r.beverage.id
              ? "border-orange-500 bg-orange-50 shadow-orange-100"
              : "border-gray-100 bg-white hover:border-blue-200 shadow-sm"
              }`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

              <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    {i === 0 && <span className="text-2xl">🥇</span>}
                    {i === 1 && <span className="text-2xl">🥈</span>}
                    {i === 2 && <span className="text-2xl">🥉</span>}
                    <span className="text-gray-800">{r.beverage.name}</span>
                  </h3>
                  <div className="md:hidden">
                    <span className="text-sm bg-blue-100 text-blue-700 font-medium px-2 py-1 rounded-full">{r.beverage.type}</span>
                  </div>
                </div>

                <p className="text-gray-600 flex items-start gap-2 text-sm md:text-base">
                  <Info className="shrink-0 w-4 h-4 mt-0.5 text-blue-500" />
                  <span>{r.reason}</span>
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full border border-blue-100 hidden md:inline-block">
                    {r.beverage.type}
                  </span>
                  {r.beverage.tags.map((tag: string) => (
                    <span key={tag} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-2">
                  <button
                    onClick={() => toggleIngredients(r.beverage.name, r.beverage.id)}
                    className="text-sm font-medium text-orange-600 hover:text-orange-700 underline underline-offset-4 decoration-orange-200 hover:decoration-orange-400 transition-all"
                  >
                    {expandedId === r.beverage.id ? "ซ่อนส่วนผสม" : "ดูส่วนผสม"}
                  </button>
                </div>
              </div>

              {/* Action */}
              <button
                onClick={() => handleSelect(r.beverage.name, r.beverage.id)}
                disabled={isSelecting && selectedId !== r.beverage.id}
                className={`shrink-0 w-full md:w-auto px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${selectedId === r.beverage.id
                    ? "bg-orange-500 text-white shadow-md shadow-orange-200"
                    : "bg-blue-50 text-blue-700 hover:bg-blue-100"
                  }`}
              >
                {selectedId === r.beverage.id ? (
                  <>
                    <CheckCircle2 size={18} /> เลือกเมนูนี้แล้ว
                  </>
                ) : (
                  <>
                    <Coffee size={18} /> เลือกเมนูนี้
                  </>
                )}
              </button>

            </div>

            {/* Ingredients Expanded Area */}
            {expandedId === r.beverage.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                className="mt-4 pt-4 border-t border-gray-100 overflow-hidden"
              >
                <div className="p-4 bg-orange-50/50 rounded-xl border border-orange-100/50">
                  <h4 className="font-semibold text-orange-900 mb-2 flex items-center gap-2">
                    <Info size={16} className="text-orange-500" />
                    อธิบายส่วนผสม
                  </h4>
                  {explanations[r.beverage.id]?.loading ? (
                    <p className="text-orange-700/60 text-sm animate-pulse">กำลังวิเคราะห์ส่วนผสมจากข้อมูลเมนู...</p>
                  ) : (
                    <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
                      {explanations[r.beverage.id]?.text}
                    </p>
                  )}
                </div>
              </motion.div>
            )}

          </motion.div>
        ))}
      </div>

      <hr className="border-gray-200" />

      {/* Footer Actions & HITL */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">

        <div className="flex flex-col items-center md:items-start gap-2">
          <p className="text-sm font-medium text-gray-700">คำแนะนำเหล่านี้ตรงใจคุณหรือไม่?</p>
          <div className="flex gap-2">
            <button
              onClick={() => handleFeedback("LIKE")}
              className={`p-2 rounded-lg border transition-all ${feedback === "LIKE" ? "bg-green-500 text-white border-green-600" : "bg-white text-gray-500 hover:bg-gray-50"}`}
            >
              <ThumbsUp size={20} />
            </button>
            <button
              onClick={() => handleFeedback("DISLIKE")}
              className={`p-2 rounded-lg border transition-all ${feedback === "DISLIKE" ? "bg-red-500 text-white border-red-600" : "bg-white text-gray-500 hover:bg-gray-50"}`}
            >
              <ThumbsDown size={20} />
            </button>
          </div>
        </div>

        <button
          onClick={() => {
            localStorage.removeItem("flowStartTime"); // reset
            router.push("/");
          }}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium px-4 py-2"
        >
          <RefreshCw size={18} />
          ขอคำแนะนำใหม่ / ปรับความต้องการ
        </button>

      </div>

      {/* History */}
      <HistoryList />
    </div>
  );
}

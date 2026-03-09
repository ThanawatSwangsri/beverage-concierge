"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

interface HistoryItem {
  id: string;
  selectedMenu: string;
  createdAt: string;
}

export default function HistoryList() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/history")
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data)) setHistory(data);
        setLoading(false);
      })
      .catch((e) => {
        console.error(e);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-sm text-gray-500">กำลังโหลดประวัติ...</div>;
  if (history.length === 0) return null;

  return (
    <div className="mt-8 pt-6 border-t border-gray-100">
      <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wider">
        <Clock size={16} /> ประวัติการแนะนำล่าสุด
      </h4>
      <div className="flex flex-wrap gap-2">
        {history.map(item => (
          <span key={item.id} className="text-xs bg-gray-50 text-gray-600 border border-gray-200 px-3 py-1.5 rounded-full">
            {item.selectedMenu}
          </span>
        ))}
      </div>
    </div>
  );
}

import ResultsDashboard from "@/components/ResultsDashboard";
import { notFound } from "next/navigation";
import { getDb } from "@/services/db";

// Force Next.js to not cache this component
export const dynamic = "force-dynamic";

export default async function ResultsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // Ideally fetch from DB
  const db = await getDb();
  
  const record = await db.get(
    "SELECT * FROM RecommendationHistory WHERE id = ?",
    [id]
  );

  if (!record) {
    return notFound();
  }

  const results = JSON.parse(record.recommendedResults);

  return (
    <main className="p-6 md:p-10">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">
          เมนูที่เราแนะนำสำหรับคุณ
        </h1>
        <p className="text-gray-600">
          คัดสรรจากความต้องการของคุณโดยเฉพาะ
        </p>
      </div>

      <ResultsDashboard recommendationId={id} results={results} initialFeedback={record.feedback || null} />
    </main>
  );
}

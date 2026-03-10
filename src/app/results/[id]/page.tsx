import ResultsDashboard from "@/components/ResultsDashboard";
import { notFound } from "next/navigation";
import { prisma } from "@/services/db";

// Force Next.js to not cache this component
export const dynamic = "force-dynamic";

export default async function ResultsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const record = await prisma.recommendationHistory.findUnique({
    where: { id }
  });

  if (!record) {
    return notFound();
  }

  const parsed = JSON.parse(record.recommendedResults);
  let results = [];
  let friendlySummary = "นี่คือเมนูที่เราคัดสรรมาเพื่อคุณโดยเฉพาะ!";

  // Handle both old array format and new object format (with AI summary)
  if (Array.isArray(parsed)) {
    results = parsed;
  } else {
    results = parsed.results || [];
    friendlySummary = parsed.friendlySummary || friendlySummary;
  }

  return (
    <main className="p-6 md:p-10">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">
          เมนูที่เราแนะนำสำหรับคุณ
        </h1>
        <p className="text-gray-600">
          {friendlySummary}
        </p>
      </div>

      <ResultsDashboard
        recommendationId={id}
        results={results}
        initialFeedback={record.feedback || null}
        friendlySummary={friendlySummary}
      />
    </main>
  );
}

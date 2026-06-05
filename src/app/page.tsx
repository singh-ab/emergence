import { prisma } from "@/lib/db";
import ActionButtons from "@/components/ActionButtons";
export default async function Home() {
  const clusters = await prisma.topicCluster.findMany({
    include: {
      topics: true,
      weeklyScores: {
        orderBy: { weekStart: "desc" },
        take: 1,
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-[family-name:var(--font-geist-sans)]">
      <main className="max-w-6xl mx-auto space-y-8">
        <header className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Trend Mapper</h1>
            <p className="text-gray-500">
              Cross-source signals for emerging tech.
            </p>
          </div>
          <ActionButtons />
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Topic Heat Map (This Week)
            </h2>
            {clusters.length === 0 ? (
              <div className="text-gray-400 py-12 text-center rounded-lg border-2 border-dashed border-gray-100">
                No clusters found. Run ingestion to start building mapping.
              </div>
            ) : (
              <div className="space-y-4">
                {clusters.map((cluster) => {
                  const score = cluster.weeklyScores[0]?.score || 0;
                  return (
                    <div
                      key={cluster.id}
                      className="p-4 rounded-lg bg-gray-50 border border-gray-100 hover:border-blue-200 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-gray-900">
                          {cluster.name}
                        </h3>
                        <span className="px-3 py-1 bg-green-100 text-green-700 font-bold rounded-full text-sm">
                          Score: {score.toFixed(1)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        {cluster.synthesis || "Pending synthesis..."}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {cluster.topics.map((t) => (
                          <span
                            key={t.id}
                            className="px-2 py-1 bg-white border border-gray-200 text-gray-600 text-xs rounded-md shadow-sm"
                          >
                            {t.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
                Newly Accelerating
              </h2>
              <ul className="space-y-3">
                <li className="text-gray-500 text-sm italic">
                  Insufficient weekly data to calculate delta.
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Watchlist
              </h2>
              <p className="text-gray-500 text-sm">
                Topics with rising research paper count but low conference
                traction.
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                <li className="p-3 bg-gray-50 rounded-lg text-gray-700 border border-gray-100">
                  LLM Evaluation Frameworks
                </li>
                <li className="p-3 bg-gray-50 rounded-lg text-gray-700 border border-gray-100">
                  Neuromorphic Hardware for AI
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

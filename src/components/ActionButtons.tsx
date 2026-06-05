"use client";

import { useState } from "react";

export default function ActionButtons() {
  const [loading, setLoading] = useState(false);

  const handleIngest = async () => {
    setLoading(true);
    try {
      await fetch("/api/ingest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "arxiv" }),
      });
      alert(
        "Ingestion complete! Note: You still need to run Synthesis to generate topics.",
      );
    } catch (e) {
      console.error(e);
      alert("Failed to run ingest.");
    } finally {
      setLoading(false);
    }
  };

  const handleSynthesis = async () => {
    setLoading(true);
    try {
      await fetch("/api/ingest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "groq" }),
      });
      alert(
        "Synthesis complete! Refresh the page to see the new topics mapped.",
      );
    } catch (e) {
      console.error(e);
      alert("Failed to run synthesis.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex gap-4">
      <button
        onClick={handleIngest}
        disabled={loading}
        className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm disabled:opacity-50"
      >
        {loading ? "Running..." : "Run Ingest (arXiv)"}
      </button>
      <button
        onClick={handleSynthesis}
        disabled={loading}
        className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm disabled:opacity-50"
      >
        {loading ? "Running..." : "Run Synthesis (Groq)"}
      </button>
    </div>
  );
}

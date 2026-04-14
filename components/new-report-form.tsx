"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function NewReportForm({ spotSlug }: { spotSlug: string }) {
  const [content, setContent] = useState("");
  const [surfRating, setSurfRating] = useState(3);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const response = await fetch("/api/reports", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        spotSlug,
        content,
        surfRating,
      }),
    });

    setLoading(false);

    if (!response.ok) {
      const body = (await response.json()) as { error?: string };
      setError(body.error ?? "Unable to submit report.");
      return;
    }

    setContent("");
    setSurfRating(3);
    router.refresh();
  }

  return (
    <form className="space-y-4 rounded-lg border border-slate-200 bg-white p-4" onSubmit={handleSubmit}>
      <h3 className="text-lg font-semibold text-slate-900">Post today&apos;s conditions</h3>
      <label className="block text-sm font-medium text-slate-700">
        Surf rating (1-5)
        <input
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
          max={5}
          min={1}
          onChange={(event) => setSurfRating(Number(event.target.value))}
          required
          type="number"
          value={surfRating}
        />
      </label>
      <label className="block text-sm font-medium text-slate-700">
        Report
        <textarea
          className="mt-1 min-h-28 w-full rounded-md border border-slate-300 px-3 py-2"
          onChange={(event) => setContent(event.target.value)}
          placeholder="How was the crowd, wind, and shape today?"
          required
          value={content}
        />
      </label>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <button
        className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-500 disabled:opacity-60"
        disabled={loading}
        type="submit"
      >
        {loading ? "Posting..." : "Post report"}
      </button>
    </form>
  );
}

"use client";

import { Suspense } from "react";
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { summarizeVideo } from "../api";

function ResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const url = searchParams.get("link") || "";

  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!url) return;
    const fetchSummary = async () => {
      try {
        setLoading(true);
        const data = await summarizeVideo(url);
        setSummary(data.summary);
      } catch (err) {
        setError("Something went wrong. Is this a public YouTube video?");
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, [url]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center gap-5">
        <div className="relative">
          <div className="w-14 h-14 border-2 border-green-500/20 rounded-full" />
          <div className="w-14 h-14 border-2 border-green-400 border-t-transparent rounded-full animate-spin absolute inset-0" />
        </div>
        <div className="text-center">
          <p className="text-white font-medium mb-1">Analyzing video...</p>
          <p className="text-slate-500 text-sm max-w-xs break-all">{url}</p>
        </div>
        <div className="flex gap-2 mt-2">
          {["Fetching transcript", "Reading content", "Generating summary"].map((step, i) => (
            <span key={step} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-slate-500">
              {step}
            </span>
          ))}
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">⚠️</span>
          </div>
          <p className="text-white font-semibold mb-2">Something went wrong</p>
          <p className="text-slate-500 text-sm mb-6">{error}</p>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-2.5 bg-green-500 text-black font-bold rounded-xl text-sm hover:bg-green-400 transition-colors"
          >
            Try Another Video
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] p-6">
      {/* Background grid */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(34,197,94,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.02)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />
      
      <div className="relative max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-10 pt-4">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm"
          >
            ← Back
          </button>
          <div className="flex items-center gap-2 text-slate-600 text-xs">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            YouTube Summarizer
          </div>
        </div>

        {/* Video URL pill */}
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 mb-8 w-fit max-w-full">
          <svg className="w-4 h-4 text-red-500 shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
          <span className="text-slate-400 text-xs truncate">{url}</span>
        </div>

        {/* Summary card */}
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 bg-green-400 rounded-full" />
            <span className="text-green-400 text-xs font-semibold uppercase tracking-widest">AI Summary</span>
          </div>
          <div className="prose prose-invert prose-green max-w-none prose-headings:text-white prose-p:text-slate-300 prose-li:text-slate-300 prose-strong:text-white">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{summary}</ReactMarkdown>
          </div>
        </div>

        {/* Footer action */}
        <div className="mt-6 text-center">
          <button
            onClick={() => router.push("/")}
            className="px-6 py-2.5 bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl text-sm hover:bg-green-500/20 transition-colors"
          >
            Summarize Another Video
          </button>
        </div>
      </div>
    </main>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-green-400 border-t-transparent rounded-full animate-spin" />
      </main>
    }>
      <ResultsContent />
    </Suspense>
  );
}
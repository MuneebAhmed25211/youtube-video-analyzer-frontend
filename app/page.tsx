"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [link, setLink] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!link.trim()) return;
    router.push(`/results?link=${encodeURIComponent(link)}`);
  };

  const examples = [
    { label: "🐳 Learn Docker in 1 Hour", url: "https://www.youtube.com/watch?v=pTFZFxd5DO8" },
    { label: "🦜 LangChain Crash Course", url: "https://www.youtube.com/watch?v=lG7Uxts9SXs" },
    { label: "⚡ FastAPI Tutorial", url: "https://www.youtube.com/watch?v=0sOvCWFmrtA" },
  ];

  return (
    <main className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
      
      {/* Green glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-green-500/10 blur-[120px] rounded-full pointer-events-none" />

      {/* YouTube icon */}
      <div className="relative mb-6 w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-900/50">
        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      </div>

      {/* Badge */}
      <div className="relative mb-5 px-4 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-xs font-medium tracking-wider uppercase">
        Powered by Groq + LangChain
      </div>

      {/* Title */}
      <h1 className="relative text-5xl md:text-6xl font-black text-white text-center mb-4 tracking-tight">
        YouTube <span className="text-green-400">Summarizer</span>
      </h1>
      <p className="relative text-slate-500 text-center mb-10 text-base max-w-sm leading-relaxed">
        Paste any YouTube URL and get an instant AI summary, key takeaways, and audience insights.
      </p>

      {/* Form */}
      <form onSubmit={handleSubmit} className="relative w-full max-w-xl mb-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 focus-within:border-green-500/50 transition-colors">
            {/* YouTube icon inside input */}
            <svg className="w-5 h-5 text-red-500 shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            <input
              type="text"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://youtube.com/watch?v=..."
              className="flex-1 bg-transparent text-white placeholder-slate-600 text-sm outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={!link.trim()}
            className="w-full py-3.5 bg-green-500 hover:bg-green-400 disabled:opacity-30 disabled:cursor-not-allowed text-black font-bold rounded-2xl transition-all duration-200 text-sm tracking-wide"
          >
            Generate Summary →
          </button>
        </div>
      </form>

      {/* Example videos */}
      <div className="relative flex flex-col items-center gap-3 w-full max-w-xl">
        <p className="text-slate-600 text-xs uppercase tracking-wider">Try an example</p>
        <div className="flex flex-wrap gap-2 justify-center">
          {examples.map((ex) => (
            <button
              key={ex.label}
              onClick={() => setLink(ex.url)}
              className="px-4 py-2 text-xs text-slate-400 bg-white/5 border border-white/10 rounded-xl hover:border-green-500/40 hover:text-green-400 hover:bg-green-500/5 transition-all duration-200"
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

    </main>
  );
}
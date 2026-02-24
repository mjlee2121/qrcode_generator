"use client";

import Image from "next/image";
import { useState } from "react";
export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [qrUrl, setQrUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    if (!inputValue.trim()) {
      setError("Please enter some text.");
      return;
    }
    setError(null);
    setQrUrl(null);
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: inputValue }),
      });
      if (!res.ok) throw new Error("Failed to generate QR code");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      setQrUrl(url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans flex flex-col items-center justify-center px-4">
      <main className="w-full max-w-md flex flex-col items-center gap-8">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-50">
          QR Code Generator
        </h1>
        <div className="w-full flex flex-col gap-4">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter text or URL..."
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
          <button
            type="button"
            onClick={handleGenerate}
            disabled={loading}
            className="w-full rounded-lg bg-emerald-600 px-4 py-3 font-medium text-white transition-colors hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Generating…" : "Generate"}
          </button>
        </div>
        {error && (
          <p className="text-sm text-red-400" role="alert">
            {error}
          </p>
        )}
        {qrUrl && (
          <div className="rounded-lg border border-zinc-700 bg-zinc-900 p-4">
            <Image
              src={qrUrl}
              alt="Generated QR code"
              width={300}
              height={300}
              style={{ imageRendering: "pixelated" }}
              className="object-contain"
              unoptimized
            />
          </div>
        )}
      </main>
    </div>
  );
}

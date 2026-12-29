"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import FeatureSection from "@/components/FeatureSection";
import GenerateButton from "@/components/GenerateButton";
import Header from "@/components/Header";
import QuoteCard from "@/components/QuoteCard";
import { getQuote, type Quote } from "@/lib/quotes";

export default function Home() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  // A ref blocks duplicate requests immediately, before React re-renders.
  const inFlight = useRef(false);

  const loadQuote = useCallback(async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    setIsLoading(true);
    setHasError(false);

    try {
      setQuote(await getQuote());
    } catch {
      setHasError(true);
    } finally {
      inFlight.current = false;
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    // Deferred so that no state is set synchronously inside the effect.
    const timer = setTimeout(loadQuote, 0);
    return () => clearTimeout(timer);
  }, [loadQuote]);

  return (
    <div className="flex min-h-dvh flex-col overflow-x-hidden">
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center gap-10 bg-[#6f6fae] bg-[url('/images/mountain-sunset.jpg')] bg-cover bg-center px-5 pb-20 pt-10">
        <p className="max-w-xl rounded-full bg-white/85 px-5 py-2 text-center text-sm text-navy">
          Random inspirational, motivational and life quotes, free with one click.
        </p>
        <QuoteCard quote={quote} isLoading={isLoading} hasError={hasError} onRetry={loadQuote} />
        <GenerateButton isLoading={isLoading} onClick={loadQuote} />
      </main>
      <FeatureSection />
    </div>
  );
}

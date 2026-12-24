import { Quote as QuoteIcon } from "lucide-react";
import type { Quote } from "@/lib/quotes";

interface QuoteCardProps {
  quote: Quote | null;
  isLoading: boolean;
  hasError: boolean;
  onRetry: () => void;
}

export default function QuoteCard({ quote, isLoading, hasError, onRetry }: QuoteCardProps) {
  const isLong = (quote?.quote.length ?? 0) > 140;

  return (
    <section
      aria-live="polite"
      aria-busy={isLoading}
      className="w-full max-w-3xl rounded-3xl bg-white/90 px-6 py-7 text-center shadow-2xl shadow-navy/25 backdrop-blur-md sm:px-14"
    >
      <div aria-hidden className="flex items-center gap-6 sm:gap-24">
        <span className="h-px flex-1 bg-line" />
        <QuoteIcon fill="currentColor" strokeWidth={0} className="size-9 rotate-180 text-purple sm:size-12" />
        <span className="h-px flex-1 bg-line" />
      </div>

      {hasError ? (
        <div className="py-8">
          <p className="text-lg font-semibold">
            We couldn’t load a quote. Check your connection and try again.
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-5 cursor-pointer rounded-full bg-purple px-7 py-2.5 font-semibold text-white hover:brightness-110"
          >
            Retry
          </button>
        </div>
      ) : !quote ? (
        <p className="py-12 text-muted motion-safe:animate-pulse">Finding a quote…</p>
      ) : (
        <figure
          key={quote.id}
          className={`animate-fade-in transition-opacity ${isLoading ? "opacity-40" : ""}`}
        >
          <blockquote
            className={`mt-5 text-balance break-words font-bold leading-tight ${
              isLong
                ? "text-[clamp(1.25rem,3vw,2rem)]"
                : "text-[clamp(1.6rem,4.5vw,2.85rem)]"
            }`}
          >
            “{quote.quote}”
          </blockquote>
          <figcaption className="mt-7 flex items-center gap-4 italic text-muted sm:px-12 sm:text-2xl">
            <span aria-hidden className="h-px flex-1 bg-line" />
            <span>— {quote.author} —</span>
            <span aria-hidden className="h-px flex-1 bg-line" />
          </figcaption>
        </figure>
      )}
    </section>
  );
}

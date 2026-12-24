import { Quote, Sparkle } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between bg-white/90 px-5 py-4 backdrop-blur sm:px-9 sm:py-5">
      <div className="flex items-center gap-3 sm:gap-4">
        <Quote aria-hidden fill="currentColor" strokeWidth={0} className="size-9 rotate-180 text-purple sm:size-13" />
        <h1 className="text-xl font-bold tracking-tight sm:text-3xl">
          Quote-<span className="text-purple">Generator</span>
        </h1>
      </div>
      <div className="flex items-center gap-6">
        <p className="hidden border-r border-line py-1 pr-6 text-muted md:block">
          Get inspired. One quote at a time.
        </p>
        <Sparkle aria-hidden className="size-6 text-purple sm:size-7" />
      </div>
    </header>
  );
}

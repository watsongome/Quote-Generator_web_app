import { RefreshCw } from "lucide-react";

interface GenerateButtonProps {
  isLoading: boolean;
  onClick: () => void;
}

export default function GenerateButton({ isLoading, onClick }: GenerateButtonProps) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onClick}
        disabled={isLoading}
        className="flex min-w-56 cursor-pointer items-center justify-center gap-4 rounded-full border-2 border-white/25 bg-linear-to-b from-[#6a2ee6] to-[#4a1cc4] px-10 py-4 text-xl font-semibold text-white shadow-xl shadow-navy/40 transition hover:scale-105 hover:brightness-110 active:scale-95 disabled:cursor-wait disabled:opacity-80 disabled:hover:scale-100 sm:min-w-76 sm:py-6 sm:text-3xl"
      >
        <RefreshCw aria-hidden className={`size-6 sm:size-8 ${isLoading ? "animate-spin" : ""}`} />
        Generate
      </button>
      <svg
        aria-hidden
        viewBox="0 0 40 70"
        className="absolute -right-11 -top-3 w-8 stroke-white"
        strokeWidth="4"
        strokeLinecap="round"
      >
        <path d="M4 18 10 4M14 36l18-8M18 54l16 8" />
      </svg>
    </div>
  );
}

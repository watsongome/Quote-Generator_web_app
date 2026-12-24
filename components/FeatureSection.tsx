import { Heart, Smile, Zap } from "lucide-react";
import FeatureItem, { type Feature } from "./FeatureItem";

const features: Feature[] = [
  { icon: Zap, title: "Instant Inspiration", subtitle: "A new quote with one click" },
  { icon: Smile, title: "Positive Vibes", subtitle: "Fuel your day" },
  { icon: Heart, title: "Simple & Free", subtitle: "No sign-up required" },
];

export default function FeatureSection() {
  return (
    <footer className="relative bg-lavender px-3 pb-5 pt-2 md:pb-7">
      {/* Curved top edge that overlaps the scenery */}
      <svg
        aria-hidden
        viewBox="0 0 1000 50"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-full -mb-px h-7 w-full fill-lavender md:h-12"
      >
        <path d="M0 50V38C130 2 260-4 420 16s250 30 370 18 160-6 210 6v10Z" />
      </svg>
      <ul className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-line">
        {features.map((feature) => (
          <FeatureItem key={feature.title} {...feature} />
        ))}
      </ul>
      <p className="mt-4 border-t border-line/60 pt-3 text-center text-xs text-muted md:text-sm">
        Designed &amp; developed by{" "}
        <a
          href="https://watsongome-portfolio.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-purple underline-offset-4 hover:underline"
        >
          Watson Gome
        </a>
      </p>
    </footer>
  );
}

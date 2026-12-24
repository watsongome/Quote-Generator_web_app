import type { LucideIcon } from "lucide-react";

export interface Feature {
  icon: LucideIcon;
  title: string;
  subtitle: string;
}

export default function FeatureItem({ icon: Icon, title, subtitle }: Feature) {
  return (
    <li className="flex flex-col items-center gap-2 px-2 text-center md:flex-row md:justify-center md:gap-5 md:text-left">
      <Icon aria-hidden strokeWidth={1.75} className="size-7 shrink-0 text-purple md:size-10" />
      <div>
        <h2 className="text-sm font-semibold leading-tight md:text-lg">{title}</h2>
        <p className="hidden text-sm text-muted md:block">{subtitle}</p>
      </div>
    </li>
  );
}

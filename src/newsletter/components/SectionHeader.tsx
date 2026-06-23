import type { LucideIcon } from "lucide-react";

interface Props {
  kicker: string;
  title: string;
  icon?: LucideIcon;
}

export function SectionHeader({ kicker, title, icon: Icon }: Props) {
  return (
    <div>
      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-accent">
        {Icon && <Icon className="h-3.5 w-3.5" />} // {kicker}
      </div>
      <h2 className="mt-3 font-display text-3xl font-semibold md:text-5xl">{title}</h2>
    </div>
  );
}

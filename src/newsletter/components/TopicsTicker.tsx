import type { TopicItem } from "../types";

interface Props {
  topics: TopicItem[];
}

export function TopicsTicker({ topics }: Props) {
  if (!topics.length) return null;

  return (
    <div className="sticky top-[60px] z-40 border-b border-border/50 bg-background/80 backdrop-blur-md py-2 overflow-hidden">
      <div className="flex w-max animate-marquee gap-8">
        {[...topics, ...topics].map((t, i) =>
          t.href ? (
            <a
              key={i}
              href={t.href}
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground whitespace-nowrap hover:text-accent transition-colors"
            >
              <span className="text-accent">◆</span>
              {t.label}
            </a>
          ) : (
            <span
              key={i}
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground whitespace-nowrap"
            >
              <span className="text-accent">◆</span>
              {t.label}
            </span>
          )
        )}
      </div>
    </div>
  );
}

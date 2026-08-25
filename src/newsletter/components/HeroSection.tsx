import { Fragment } from "react";
import type { HeroStat } from "../types";

interface Props {
  editionBadge: string;
  background?: string;
  tagline: string;
  taglineBadge?: string;
  description: string;
  stats: HeroStat[];
  marqueeItems: string[];
}

export function HeroSection({
  editionBadge,
  background,
  tagline,
  taglineBadge,
  description,
  stats,
  marqueeItems,
}: Props) {
  return (
    <section className="relative">
      {background && (
        <img
          src={background}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
          width={1920}
          height={1080}
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background" />
      <div className="relative mx-auto max-w-6xl px-5 pt-8 pb-8 md:pt-12 md:pb-10">
        <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs font-mono uppercase tracking-widest text-accent">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          {editionBadge}
        </div>
        <p className="mt-3 text-sm text-muted-foreground md:text-base">
          {tagline}
          {taglineBadge && (
            <>
              {" "}
              <span className="text-accent font-medium">{taglineBadge}</span>
            </>
          )}
        </p>
        <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] md:text-7xl lg:text-8xl">
          Roboteasy <br />
          <span className="text-gradient">em movimento</span>
        </h1>
        <div className="mt-6 text-base text-muted-foreground md:text-lg whitespace-pre-line leading-relaxed">
          {description}
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6 max-w-3xl">
          {stats.map((s, i) => (
            <div key={i} className="glass rounded-2xl p-4">
              <s.icon className="h-5 w-5 text-accent" />
              <div
                className={`mt-3 font-display font-semibold ${
                  s.v.length > 20
                    ? "text-base leading-snug"
                    : s.v.length > 5
                      ? "text-xl leading-tight"
                      : "text-3xl md:text-4xl"
                }`}
              >
                {s.v}
              </div>
              {s.l && (
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  {s.l}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {marqueeItems.length > 0 && (
        <div className="relative border-y border-border/60 bg-card/30 py-4 overflow-hidden">
          <div className="flex w-max animate-marquee gap-12 px-5 font-mono text-sm uppercase tracking-widest text-muted-foreground">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex items-center gap-12">
                {marqueeItems.map((item, j) => (
                  <Fragment key={j}>
                    <span>{item}</span>
                    <span className="text-accent">◆</span>
                  </Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

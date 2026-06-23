import { ArrowUpRight, Pin } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { MuralData } from "../types";

interface Props {
  mural: MuralData;
}

export function MuralSection({ mural }: Props) {
  return (
    <section id="mural" className="mx-auto max-w-6xl px-5 py-8">
      <SectionHeader kicker="Aconteceu por aqui" title="Mural Roboteasy" icon={Pin} />
      <p className="mt-4 text-sm text-muted-foreground leading-relaxed md:text-base">
        {mural.intro}
      </p>
      <div className="mt-8 flex flex-col gap-5">
        {mural.items.map((item) => {
          const inner = item.image ? (
            <div className="flex flex-col">
              <div className="overflow-hidden rounded-t-2xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full object-contain transition group-hover:scale-105"
                />
              </div>
              <div className="p-7 flex flex-col gap-3">
                <span className="inline-flex self-start rounded-full bg-accent/20 border border-accent/30 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent">
                  {item.badge}
                </span>
                <h3 className="font-display text-xl font-semibold md:text-2xl">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed md:text-base whitespace-pre-line">
                  {item.description}
                </p>
                {item.url && (
                  <div className="mt-2 inline-flex items-center gap-2 self-start rounded-full bg-accent px-5 py-2 font-mono text-xs uppercase tracking-widest text-accent-foreground transition group-hover:opacity-80">
                    {item.urlLabel ?? "Acessar"} <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="p-7 flex flex-col gap-3">
              <span className="inline-flex self-start rounded-full bg-accent/20 border border-accent/30 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent">
                {item.badge}
              </span>
              <h3 className="font-display text-xl font-semibold md:text-2xl">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed md:text-base whitespace-pre-line">
                {item.description}
              </p>
              {item.url && (
                <div className="mt-2 inline-flex items-center gap-2 self-start rounded-full bg-accent px-5 py-2 font-mono text-xs uppercase tracking-widest text-accent-foreground transition group-hover:opacity-80">
                  {item.urlLabel ?? "Acessar"} <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              )}
            </div>
          );

          return item.url ? (
            <a
              key={item.title}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group glass rounded-2xl transition hover:translate-y-[-2px] hover:shadow-card"
            >
              {inner}
            </a>
          ) : (
            <article key={item.title} className="glass rounded-2xl">
              {inner}
            </article>
          );
        })}
      </div>
    </section>
  );
}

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
          const media = item.videoUrl ? (
            <div className="mx-auto w-full max-w-[260px] overflow-hidden rounded-t-2xl bg-card/40 sm:max-w-[300px]">
              <div className="aspect-[9/16]">
                <iframe
                  src={item.videoUrl}
                  title={item.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          ) : item.images && item.images.length > 0 ? (
            <div className={`grid gap-1 overflow-hidden rounded-t-2xl bg-card/40 ${item.images.length > 1 ? "grid-cols-2" : ""}`}>
              {item.images.map((src, i) => (
                <div key={i} className="aspect-[4/3] overflow-hidden">
                  <img src={src} alt={item.title} className="h-full w-full object-contain" />
                </div>
              ))}
            </div>
          ) : item.image ? (
            <div className="overflow-hidden rounded-t-2xl">
              <img
                src={item.image}
                alt={item.title}
                className="w-full object-contain transition group-hover:scale-105"
              />
            </div>
          ) : null;

          const inner = (
            <div className="flex flex-col">
              {media}
              <div className="p-7 flex flex-col gap-3">
                <span className="inline-flex self-start rounded-full bg-accent/20 border border-accent/30 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent">
                  {item.badge}
                </span>
                <h3 className="font-display text-xl font-semibold md:text-2xl">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed md:text-base whitespace-pre-line">
                  {item.description}
                </p>
                {item.url && item.videoUrl && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 self-start rounded-full bg-accent px-5 py-2 font-mono text-xs uppercase tracking-widest text-accent-foreground transition hover:opacity-80"
                  >
                    {item.urlLabel ?? "Acessar"} <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {item.url && !item.videoUrl && (
                  <div className="mt-2 inline-flex items-center gap-2 self-start rounded-full bg-accent px-5 py-2 font-mono text-xs uppercase tracking-widest text-accent-foreground transition group-hover:opacity-80">
                    {item.urlLabel ?? "Acessar"} <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
            </div>
          );

          const wrapAsLink = !!item.url && !item.videoUrl;

          return wrapAsLink ? (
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

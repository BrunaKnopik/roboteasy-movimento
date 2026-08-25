import { ArrowUpRight, Megaphone } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { CampanhasData } from "../types";

interface Props {
  campanhas: CampanhasData;
}

export function CampanhasSection({ campanhas }: Props) {
  return (
    <section id="campanhas" className="mx-auto max-w-6xl px-5 py-8">
      <SectionHeader kicker="Participe" title="Campanhas em Movimento" icon={Megaphone} />
      {campanhas.intro && (
        <p className="mt-4 max-w-2xl text-sm text-muted-foreground leading-relaxed md:text-base">
          {campanhas.intro}
        </p>
      )}
      {(() => {
        const linked = campanhas.campaigns.filter((c) => c.url);
        const standalone = campanhas.campaigns.filter((c) => !c.url);

        const renderCard = (c: (typeof campanhas.campaigns)[0], fullWidth = false) => {
          const inner = (
            <div className="flex flex-col h-full">
              {c.image && (
                <div className="flex justify-center bg-card/40 p-4">
                  <img
                    src={c.image}
                    alt={c.title}
                    className="max-h-[520px] w-auto max-w-full object-contain rounded-xl"
                  />
                </div>
              )}
              <div className={`p-7 flex flex-col gap-3 h-full ${fullWidth ? "md:flex-row md:items-start md:gap-8" : ""}`}>
                <span className={`text-3xl ${fullWidth ? "md:mt-1 shrink-0" : ""}`}>{c.emoji}</span>
                <div className="flex flex-col gap-3 flex-1">
                  <h3 className="font-display text-lg font-semibold leading-snug">{c.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">{c.description}</p>
                  {c.url && c.urlLabel && (
                    <div className="mt-1 inline-flex items-center gap-1.5 self-start font-mono text-[10px] uppercase tracking-widest text-accent group-hover:underline">
                      {c.urlLabel} <ArrowUpRight className="h-3 w-3" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          );

          return c.url ? (
            <a
              key={c.title}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group glass rounded-2xl flex flex-col transition hover:translate-y-[-2px] hover:shadow-card"
            >
              {inner}
            </a>
          ) : (
            <article key={c.title} className="glass rounded-2xl flex flex-col">
              {inner}
            </article>
          );
        };

        return (
          <div className="mt-8 flex flex-col gap-5">
            {linked.length > 0 && (
              <div className="grid gap-5 md:grid-cols-2">
                {linked.map((c) => renderCard(c))}
              </div>
            )}
            {standalone.map((c) => renderCard(c, true))}
          </div>
        );
      })()}
    </section>
  );
}

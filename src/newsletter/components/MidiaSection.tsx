import { ArrowUpRight, Newspaper } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { FeaturedArticleData, PressArticleData } from "../types";

interface Props {
  featuredArticle?: FeaturedArticleData;
  pressArticles: PressArticleData[];
  mediaStats: Array<{ v: string; l: string }>;
}

export function MidiaSection({ featuredArticle, pressArticles, mediaStats }: Props) {
  return (
    <section id="midia" className="mx-auto max-w-6xl px-5 py-8">
      <SectionHeader kicker="Na mídia" title="Roboteasy nas manchetes" icon={Newspaper} />
      <div className="mt-8 flex flex-col gap-6">
        {featuredArticle && (
          <article className="group relative overflow-hidden rounded-2xl glass shadow-card">
            <div
              className={`relative overflow-hidden ${
                featuredArticle.videoUrl ? "aspect-[16/9]" : "aspect-square bg-card/40"
              }`}
            >
              {featuredArticle.videoUrl ? (
                <iframe
                  src={featuredArticle.videoUrl}
                  title={featuredArticle.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              ) : featuredArticle.image ? (
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="absolute inset-0 h-full w-full object-contain"
                />
              ) : null}
              <span className="absolute top-4 left-4 rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent-foreground">
                {featuredArticle.badge}
              </span>
            </div>
            <div className="p-7">
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                {featuredArticle.kicker}
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold leading-tight md:text-3xl">
                {featuredArticle.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground md:text-base whitespace-pre-line">
                {featuredArticle.description}
              </p>
              {featuredArticle.url && (
                <a
                  href={featuredArticle.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 font-mono text-xs uppercase tracking-widest text-accent-foreground transition hover:opacity-80"
                >
                  Assista ao episódio completo <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </article>
        )}

        <div className="flex flex-col gap-5">
          {pressArticles.map((a) => {
            const isHighlight = !a.url;
            const textBlock = (
              <div className="flex flex-1 min-w-0 flex-col">
                <div className="flex items-center gap-3">
                  <div className={`shrink-0 grid h-11 w-11 place-items-center rounded-xl border ${isHighlight ? "bg-accent/20 border-accent/40" : "bg-secondary border-border"}`}>
                    <Newspaper className="h-5 w-5 text-accent" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-accent">{a.src}</div>
                    <div className="font-mono text-[10px] text-muted-foreground">{a.date}</div>
                  </div>
                </div>
                <h4 className="mt-4 whitespace-pre-line font-display text-lg font-semibold leading-snug md:text-xl">{a.title}</h4>
                {a.mentions && a.mentions.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {a.mentions.map((m) => (
                      <span
                        key={m}
                        className="inline-flex items-center rounded-full bg-secondary border border-border px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                )}
                {a.url && (
                  <div className="mt-auto pt-4 inline-flex items-center gap-1.5 self-start font-mono text-[10px] uppercase tracking-widest text-accent">
                    Ler matéria completa <ArrowUpRight className="h-3 w-3" />
                  </div>
                )}
              </div>
            );
            const content = a.image ? (
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="mx-auto flex h-36 w-36 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-card/40 sm:mx-0">
                  <img src={a.image} alt={a.src} className="h-full w-full object-contain" />
                </div>
                {textBlock}
              </div>
            ) : (
              textBlock
            );
            const cardClass = `group relative flex flex-col rounded-2xl p-6 transition ${
              isHighlight
                ? "border border-accent/30 bg-accent/5"
                : "glass hover:translate-y-[-2px] hover:shadow-card"
            }`;
            if (a.url) {
              return (
                <a key={a.title} href={a.url} target="_blank" rel="noopener noreferrer" className={cardClass}>
                  {content}
                </a>
              );
            }
            return (
              <article key={a.title} className={cardClass}>
                {content}
              </article>
            );
          })}
        </div>

        {mediaStats.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {mediaStats.map((s) => (
              <div key={s.l} className="glass rounded-2xl p-5 text-center">
                <div className="font-display text-3xl font-semibold text-accent">{s.v}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

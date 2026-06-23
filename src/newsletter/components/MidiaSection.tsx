import { ArrowUpRight, Newspaper } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { FeaturedArticleData, PressArticleData } from "../types";

interface Props {
  featuredArticle: FeaturedArticleData;
  pressArticles: PressArticleData[];
  mediaStats: Array<{ v: string; l: string }>;
}

export function MidiaSection({ featuredArticle, pressArticles, mediaStats }: Props) {
  return (
    <section id="midia" className="mx-auto max-w-6xl px-5 py-8">
      <SectionHeader kicker="Na mídia" title="Roboteasy nas manchetes" icon={Newspaper} />
      <div className="mt-8 flex flex-col gap-6">
        <article className="group relative overflow-hidden rounded-2xl glass shadow-card">
          <div className="aspect-[16/9] relative overflow-hidden">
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
                className="absolute inset-0 h-full w-full object-cover"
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

        <div className="grid gap-4 md:grid-cols-2">
          {pressArticles.map((a) => {
            const isHighlight = !a.url;
            const content = (
              <>
                <div className={`shrink-0 grid h-12 w-12 place-items-center rounded-xl border ${isHighlight ? "bg-accent/20 border-accent/40" : "bg-secondary border-border"}`}>
                  <Newspaper className={`h-5 w-5 ${isHighlight ? "text-accent" : "text-accent"}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-accent">
                    {a.src}{" "}
                    <span className="text-muted-foreground text-teal-500">· {a.date}</span>
                  </div>
                  <h4 className="mt-1 font-display text-sm font-semibold leading-snug">{a.title}</h4>
                </div>
                {!isHighlight && (
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:text-accent" />
                )}
              </>
            );
            if (a.url) {
              return (
                <a
                  key={a.title}
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex gap-4 rounded-2xl glass p-5 transition hover:bg-card hover:translate-y-[-2px]"
                >
                  {content}
                </a>
              );
            }
            return (
              <article
                key={a.title}
                className="group flex gap-4 rounded-2xl p-5 border border-accent/30 bg-accent/5"
              >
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

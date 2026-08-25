import { ArrowUpRight, MapPin, MessageCircleHeart, Quote, Users } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { FeaturedVisitData, GalleryBlockData, TestimonialData, VisitCardData } from "../types";

interface Props {
  featuredVisit?: FeaturedVisitData;
  visitCards: VisitCardData[];
  testimonials?: TestimonialData[];
  galleryBlocks?: GalleryBlockData[];
}

export function VisitasSection({ featuredVisit, visitCards, testimonials, galleryBlocks }: Props) {
  const regularCards = visitCards.filter((v) => !v.url);
  const highlightCards = visitCards.filter((v) => !!v.url);

  return (
    <section id="visitas" className="mx-auto max-w-6xl px-5 py-8">
      <SectionHeader kicker="VISITAS EM CLIENTES" title="De Olho no Cliente" icon={Users} />
      <div className="mt-8 flex flex-col gap-6">
        {testimonials && testimonials.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <article
                key={t.authorName}
                className="group relative overflow-hidden rounded-2xl glass border-l-4 border-l-accent transition hover:translate-y-[-2px] hover:shadow-card flex flex-col"
              >
                <Quote className="pointer-events-none absolute -top-3 right-4 h-20 w-20 text-accent/10" strokeWidth={1} />

                <div className="relative p-7 flex flex-col gap-4">
                  <div className="flex flex-wrap gap-2">
                    {t.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full bg-accent/15 border border-accent/30 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="font-display text-lg italic text-foreground leading-relaxed md:text-xl">
                    “{t.quote}”
                  </p>

                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent/15 border border-accent/30 font-display font-semibold text-accent">
                      {t.authorName.charAt(0)}
                    </div>
                    <div>
                      <div className="font-display text-sm font-semibold">{t.authorName}</div>
                      <div className="text-xs text-muted-foreground">{t.authorRole}</div>
                    </div>
                  </div>
                </div>

                <div className="relative mt-auto border-t border-border/40 bg-card/30 px-7 py-4">
                  <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                    {t.closing}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
        {featuredVisit && (
          <article className="group glass rounded-2xl overflow-hidden transition hover:translate-y-[-2px] hover:shadow-card">
            <div className="grid md:grid-cols-[3fr_2fr]">
              <div className="p-8 flex flex-col gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                    {featuredVisit.subtitle}
                  </span>
                  <h3 className="mt-3 font-display text-4xl font-semibold">{featuredVisit.name}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed md:text-base">
                    {featuredVisit.description}
                  </p>
                  {featuredVisit.location && (
                    <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5 text-accent" /> {featuredVisit.location}
                    </div>
                  )}
                </div>
                {featuredVisit.audioSrc && (
                  <div className="rounded-xl bg-card/50 border border-border p-3">
                    <audio src={featuredVisit.audioSrc} controls className="w-full" />
                  </div>
                )}
              </div>
              <div
                className={`overflow-hidden ${
                  featuredVisit.images.length >= 2 ? "grid grid-cols-[3fr_2fr] gap-1" : ""
                }`}
              >
                {featuredVisit.images.map((img, i) => (
                  <div key={i} className="overflow-hidden bg-card/40">
                    <img src={img.src} alt={img.alt} className="h-full w-full object-contain" />
                  </div>
                ))}
              </div>
            </div>
          </article>
        )}

        {regularCards.length > 0 && (
          <div className={`grid gap-6 ${regularCards.length === 2 ? "md:grid-cols-2 md:max-w-3xl md:mx-auto" : "md:grid-cols-3"}`}>
            {regularCards.map((v) => (
              <article
                key={v.name}
                className="group glass rounded-2xl overflow-hidden transition hover:translate-y-[-2px] hover:shadow-card flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-card/40">
                  <img
                    src={v.image}
                    alt={v.name}
                    className="h-full w-full object-contain transition group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                    {v.month}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold">{v.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{v.desc}</p>
                  {v.loc && (
                    <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5 text-accent" /> {v.loc}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {highlightCards.map((v) => (
          <a
            key={v.name}
            href={v.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden rounded-2xl border border-accent/40 bg-accent/5 transition hover:bg-accent/10 hover:translate-y-[-2px] hover:shadow-glow"
          >
            <div className="grid md:grid-cols-[1fr_380px]">
              <div className="p-8 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-accent/20 border border-accent/30 px-3 py-1.5 self-start">
                    <MessageCircleHeart className="h-3.5 w-3.5 text-accent" />
                    <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                      Depoimento espontâneo · {v.month}
                    </span>
                  </div>
                  <h3 className="font-display text-3xl font-semibold leading-tight md:text-4xl">{v.name}</h3>
                  <p className="text-base text-muted-foreground leading-relaxed md:text-lg">
                    {v.desc}
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="inline-flex items-center gap-2 self-start rounded-full bg-accent px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-accent-foreground transition group-hover:opacity-90">
                    {v.urlLabel ?? "Ver no LinkedIn"} <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Cada curtida e comentário ajuda esse reconhecimento a chegar em mais pessoas. Leva menos de um minuto. 💚
                  </p>
                </div>
              </div>
              <div className="overflow-hidden md:rounded-r-2xl">
                <img
                  src={v.image}
                  alt={v.name}
                  className="h-full w-full object-contain transition group-hover:scale-105"
                />
              </div>
            </div>
          </a>
        ))}

        {galleryBlocks && galleryBlocks.map((block) => (
          <article key={block.title} className="glass rounded-2xl overflow-hidden">
            <div className="p-8 flex flex-col gap-3">
              {block.kicker && (
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  {block.kicker}
                </span>
              )}
              <h3 className="font-display text-2xl font-semibold">{block.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line md:text-base">
                {block.description}
              </p>
            </div>
            <div
              className={`grid gap-1 ${
                block.images.length >= 3 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2"
              }`}
            >
              {block.images.map((img, i) => (
                <div
                  key={i}
                  className="overflow-hidden bg-card/40"
                  style={{ aspectRatio: (block.imageAspect ?? "4/3").replace("/", " / ") }}
                >
                  <img src={img.src} alt={img.alt} className="h-full w-full object-contain" />
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

import { Users } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { NovatoData } from "../types";

interface Props {
  text: string;
  image?: string;
  images?: NovatoData[];
}

export function BemVindosSection({ text, image, images }: Props) {
  return (
    <section id="bemvindos" className="mx-auto max-w-6xl px-5 py-8">
      <SectionHeader kicker="Quem chegou?" title="Chegou e Já é da Casa" icon={Users} />
      <div className="mt-8 glass rounded-2xl overflow-hidden relative">
        <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        {image && (
          <div className="relative w-full">
            <img src={image} alt="Novatos Roboteasy" className="w-full object-contain" />
          </div>
        )}
        <div className="relative whitespace-pre-line text-sm leading-relaxed text-muted-foreground md:text-base p-8 md:p-10">
          {text}
        </div>
      </div>

      {images && images.length > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {images.map((novato) => (
            <div
              key={novato.name}
              className="group glass rounded-2xl overflow-hidden transition hover:translate-y-[-3px] hover:shadow-card"
            >
              <div className="aspect-[4/5] overflow-hidden bg-card/40">
                <img
                  src={novato.src}
                  alt={novato.name}
                  className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="px-3 py-2.5 text-center border-t border-border/40">
                <span className="font-display text-sm font-semibold">{novato.name}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

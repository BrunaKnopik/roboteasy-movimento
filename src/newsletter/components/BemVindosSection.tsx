import { Users } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

interface Props {
  text: string;
  image?: string;
}

export function BemVindosSection({ text, image }: Props) {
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
    </section>
  );
}

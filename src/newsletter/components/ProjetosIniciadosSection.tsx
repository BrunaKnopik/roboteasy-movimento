import { Sparkles } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { ProjectStartedData } from "../types";

interface Props {
  projetos: ProjectStartedData[];
  introText?: string;
}

export function ProjetosIniciadosSection({ projetos, introText }: Props) {
  if (!projetos.length) return null;

  return (
    <section id="projetos-iniciados" className="mx-auto max-w-6xl px-5 py-8">
      <SectionHeader kicker="Projetos iniciados" title="Novos projetos em movimento" icon={Sparkles} />

      {introText && (
        <p className="mt-4 text-sm text-muted-foreground leading-relaxed whitespace-pre-line md:text-base">
          {introText}
        </p>
      )}

      <div className="mt-8 overflow-hidden rounded-2xl glass">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/60 bg-card/40">
              <th className="px-6 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-accent">Cliente</th>
              <th className="px-6 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-accent">Projeto</th>
            </tr>
          </thead>
          <tbody>
            {projetos.map((p, i) => (
              <tr
                key={`${p.client}-${p.project}`}
                className={`border-b border-border/40 last:border-0 ${i % 2 === 0 ? "" : "bg-card/20"}`}
              >
                <td className="px-6 py-4 font-display font-semibold whitespace-nowrap">{p.client}</td>
                <td className="px-6 py-4 text-muted-foreground">{p.project}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

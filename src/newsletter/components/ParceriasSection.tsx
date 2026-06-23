import { Network } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { PartnerData } from "../types";

interface Props {
  partners: PartnerData[];
  introText?: string;
  closingText?: string;
}

const engagementColors: Record<string, string> = {
  Estratégico: "bg-accent/20 text-accent border-accent/30",
  Recorrente: "bg-primary/20 text-primary-foreground border-primary/30",
  Oportunístico: "bg-secondary text-muted-foreground border-border",
};

export function ParceriasSection({ partners, introText, closingText }: Props) {
  if (!partners.length) return null;

  return (
    <section id="parcerias" className="mx-auto max-w-6xl px-5 py-8">
      <SectionHeader kicker="Ecossistema" title="Parceiros Roboteasy" icon={Network} />

      {introText && (
        <p className="mt-4 text-sm text-muted-foreground leading-relaxed md:text-base">
          {introText}
        </p>
      )}

      <div className="mt-8 overflow-hidden rounded-2xl glass">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/60 bg-card/40">
              <th className="px-6 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-accent">Parceiro</th>
              <th className="px-6 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-accent">Tipo</th>
            </tr>
          </thead>
          <tbody>
            {partners.map((p, i) => (
              <tr
                key={p.name}
                className={`border-b border-border/40 last:border-0 ${i % 2 === 0 ? "" : "bg-card/20"}`}
              >
                <td className="px-6 py-4 font-display font-semibold">{p.name}</td>
                <td className="px-6 py-4 text-muted-foreground">{p.type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {closingText && (
        <p className="mt-6 text-sm text-muted-foreground leading-relaxed md:text-base">
          {closingText}
        </p>
      )}
    </section>
  );
}

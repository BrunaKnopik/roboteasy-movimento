import { Rocket } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { DeliveryData } from "../types";

interface Props {
  deliveries: DeliveryData[];
  introText?: string;
  closingText?: string;
}

export function EntregasSection({ deliveries, introText, closingText }: Props) {
  return (
    <section id="entregas" className="mx-auto max-w-6xl px-5 py-8">
      <SectionHeader kicker="Entregas concluídas" title="Projetos no ar" icon={Rocket} />

      {introText && (
        <p className="mt-4 text-sm text-muted-foreground leading-relaxed whitespace-pre-line md:text-base">
          {introText}
        </p>
      )}

      {deliveries.length > 0 && (
        <div className="mt-8 overflow-hidden rounded-2xl glass">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/60 bg-card/40">
                <th className="px-6 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-accent">Cliente</th>
                <th className="px-6 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-accent">Projeto</th>
                <th className="px-6 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-accent hidden md:table-cell">GP Responsável</th>
              </tr>
            </thead>
            <tbody>
              {deliveries.map((p, i) => (
                <tr
                  key={p.client}
                  className={`border-b border-border/40 last:border-0 ${i % 2 === 0 ? "" : "bg-card/20"}`}
                >
                  <td className="px-6 py-4 font-display font-semibold whitespace-nowrap">{p.client}</td>
                  <td className="px-6 py-4 text-muted-foreground">{p.scope}</td>
                  <td className="px-6 py-4 text-muted-foreground whitespace-nowrap hidden md:table-cell">{p.gp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {closingText && (
        <p className="mt-6 text-sm text-muted-foreground leading-relaxed whitespace-pre-line md:text-base">
          {closingText}
        </p>
      )}
    </section>
  );
}

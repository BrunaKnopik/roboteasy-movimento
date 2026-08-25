import { Rocket } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { DeliveryData } from "../types";

interface Props {
  deliveries: DeliveryData[];
  introText?: string;
  closingText?: string;
}

function DeliveryTable({ items }: { items: DeliveryData[] }) {
  const hasGp = items.some((p) => p.gp);
  return (
    <div className="overflow-hidden rounded-2xl glass">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border/60 bg-card/40">
            <th className="px-6 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-accent">Cliente</th>
            <th className="px-6 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-accent">Projeto</th>
            {hasGp && (
              <th className="px-6 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-accent hidden md:table-cell">GP Responsável</th>
            )}
          </tr>
        </thead>
        <tbody>
          {items.map((p, i) => (
            <tr
              key={`${p.client}-${p.scope}`}
              className={`border-b border-border/40 last:border-0 ${i % 2 === 0 ? "" : "bg-card/20"}`}
            >
              <td className="px-6 py-4 font-display font-semibold whitespace-nowrap">{p.client}</td>
              <td className="px-6 py-4 text-muted-foreground">{p.scope}</td>
              {hasGp && (
                <td className="px-6 py-4 text-muted-foreground whitespace-nowrap hidden md:table-cell">{p.gp ?? "—"}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function EntregasSection({ deliveries, introText, closingText }: Props) {
  const grouped = deliveries.some((d) => d.month);

  const months: string[] = [];
  if (grouped) {
    for (const d of deliveries) {
      if (d.month && !months.includes(d.month)) months.push(d.month);
    }
  }

  return (
    <section id="entregas" className="mx-auto max-w-6xl px-5 py-8">
      <SectionHeader kicker="Entregas concluídas" title="Projetos no ar" icon={Rocket} />

      {introText && (
        <p className="mt-4 text-sm text-muted-foreground leading-relaxed whitespace-pre-line md:text-base">
          {introText}
        </p>
      )}

      {grouped ? (
        <div className="mt-8 flex flex-col gap-8">
          {months.map((month) => {
            const goLive = deliveries.filter((d) => d.month === month && d.status !== "encerramento");
            const encerramentos = deliveries.filter((d) => d.month === month && d.status === "encerramento");
            return (
              <div key={month} className="flex flex-col gap-4">
                <span className="font-mono text-xs uppercase tracking-widest text-accent">{month}</span>
                {goLive.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Go-live</span>
                    <DeliveryTable items={goLive} />
                  </div>
                )}
                {encerramentos.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Encerramentos</span>
                    <DeliveryTable items={encerramentos} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        deliveries.length > 0 && (
          <div className="mt-8">
            <DeliveryTable items={deliveries} />
          </div>
        )
      )}

      {closingText && (
        <p className="mt-6 text-sm text-muted-foreground leading-relaxed whitespace-pre-line md:text-base">
          {closingText}
        </p>
      )}
    </section>
  );
}

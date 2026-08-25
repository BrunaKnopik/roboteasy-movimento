import { Handshake, RefreshCw, User } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { NewClientEntryData } from "../types";

interface Props {
  clients: NewClientEntryData[];
  closingText?: string;
  renewals?: string[];
  renewalsClosing?: string;
}

export function NovosClientesSection({ clients, closingText, renewals, renewalsClosing }: Props) {
  if (!clients.length) return null;

  const hasSegment = clients.some((c) => c.segment);
  const hasDate = clients.some((c) => c.date);
  const hasResponsible = clients.some((c) => c.responsible);
  const hasDetails = hasSegment || hasDate || hasResponsible;

  return (
    <section id="clientes" className="mx-auto max-w-6xl px-5 py-8">
      <SectionHeader kicker="Bem-vindos à base" title="Novos Clientes" icon={Handshake} />

      {hasDetails ? (
        <div className="mt-8 overflow-hidden rounded-2xl glass">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/60 bg-card/40">
                <th className="px-6 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-accent">Empresa</th>
                {hasSegment && (
                  <th className="px-6 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-accent hidden sm:table-cell">Segmento</th>
                )}
                {hasDate && (
                  <th className="px-6 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-accent hidden md:table-cell">Data</th>
                )}
                {hasResponsible && (
                  <th className="px-6 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-accent">Responsável</th>
                )}
              </tr>
            </thead>
            <tbody>
              {clients.map((c, i) => (
                <tr
                  key={c.name}
                  className={`border-b border-border/40 last:border-0 ${i % 2 === 0 ? "" : "bg-card/20"}`}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent/15 border border-accent/30">
                        <Handshake className="h-4 w-4 text-accent" />
                      </div>
                      <span className="font-display font-semibold">{c.name}</span>
                    </div>
                  </td>
                  {hasSegment && (
                    <td className="px-6 py-4 text-muted-foreground hidden sm:table-cell">{c.segment}</td>
                  )}
                  {hasDate && (
                    <td className="px-6 py-4 text-muted-foreground font-mono text-xs hidden md:table-cell">{c.date}</td>
                  )}
                  {hasResponsible && (
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <User className="h-3.5 w-3.5 text-accent shrink-0" />
                        {c.responsible}
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          {clients.map((c) => (
            <div
              key={c.name}
              className="group glass rounded-2xl p-5 flex items-center gap-3 transition hover:translate-y-[-2px] hover:shadow-card"
            >
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/15 border border-accent/30">
                <Handshake className="h-5 w-5 text-accent" />
              </div>
              <span className="font-display font-semibold leading-snug">{c.name}</span>
            </div>
          ))}
        </div>
      )}

      {closingText && (
        <p className="mt-6 text-sm text-muted-foreground leading-relaxed whitespace-pre-line md:text-base">
          {closingText}
        </p>
      )}

      {renewals && renewals.length > 0 && (
        <div className="mt-10">
          <div className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4 text-accent" />
            <span className="font-mono text-xs uppercase tracking-widest text-accent">Renovações</span>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {renewals.map((r) => (
              <div
                key={r}
                className="flex items-center gap-3 rounded-xl border border-border bg-secondary/60 px-4 py-3"
              >
                <RefreshCw className="h-4 w-4 shrink-0 text-accent" />
                <span className="font-display text-sm font-medium">{r}</span>
              </div>
            ))}
          </div>
          {renewalsClosing && (
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed whitespace-pre-line md:text-base">
              {renewalsClosing}
            </p>
          )}
        </div>
      )}
    </section>
  );
}

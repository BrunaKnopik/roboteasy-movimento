import { Handshake, User } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { NewClientEntryData } from "../types";

interface Props {
  clients: NewClientEntryData[];
  closingText?: string;
}

export function NovosClientesSection({ clients, closingText }: Props) {
  if (!clients.length) return null;

  return (
    <section id="clientes" className="mx-auto max-w-6xl px-5 py-8">
      <SectionHeader kicker="Bem-vindos à base" title="Novos Clientes" icon={Handshake} />
      <div className="mt-8 overflow-hidden rounded-2xl glass">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/60 bg-card/40">
              <th className="px-6 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-accent">Empresa</th>
              <th className="px-6 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-accent hidden sm:table-cell">Segmento</th>
              <th className="px-6 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-accent hidden md:table-cell">Data</th>
              <th className="px-6 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-accent">Responsável</th>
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
                <td className="px-6 py-4 text-muted-foreground hidden sm:table-cell">{c.segment}</td>
                <td className="px-6 py-4 text-muted-foreground font-mono text-xs hidden md:table-cell">{c.date}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <User className="h-3.5 w-3.5 text-accent shrink-0" />
                    {c.responsible}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {closingText && (
        <p className="mt-6 text-sm text-muted-foreground leading-relaxed whitespace-pre-line md:text-base">
          {closingText}
        </p>
      )}
    </section>
  );
}

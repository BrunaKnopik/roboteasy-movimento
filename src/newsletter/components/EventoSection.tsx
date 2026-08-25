import { ArrowUpRight, PartyPopper } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { EventoData } from "../types";

interface Props {
  eventos: EventoData[];
}

const MONTHS = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];

function parseSimpleDate(details: string): { day: string; month: string } | null {
  const match = details.trim().match(/^(\d{1,2})\/(\d{1,2})$/);
  if (!match) return null;
  const day = match[1].padStart(2, "0");
  const monthIndex = Number(match[2]) - 1;
  if (monthIndex < 0 || monthIndex > 11) return null;
  return { day, month: MONTHS[monthIndex] };
}

function EventoCard({ evento }: { evento: EventoData }) {
  const date = parseSimpleDate(evento.details);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-accent/30 bg-accent/5 h-full">
      <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

      {date ? (
        <div className="relative p-7 md:p-8 flex flex-col items-center gap-4 text-center h-full">
          <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-accent text-accent-foreground">
            <span className="font-display text-3xl font-bold leading-none">{date.day}</span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-widest">{date.month}</span>
          </div>
          <div className="text-2xl">{evento.emoji}</div>
          <h3 className="font-display text-xl font-semibold leading-snug md:text-2xl">{evento.title}</h3>
          {evento.description && (
            <p className="text-sm text-muted-foreground leading-relaxed md:text-base">
              {evento.description}
            </p>
          )}
          {evento.url && (
            <a
              href={evento.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-2 self-center rounded-full bg-accent px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-accent-foreground transition hover:opacity-80"
            >
              {evento.urlLabel ?? "Confirmar presença"} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      ) : (
        <div className="relative p-7 md:p-8 flex flex-col gap-4">
          <div className="text-3xl">{evento.emoji}</div>
          <h3 className="font-display text-xl font-semibold md:text-2xl">{evento.title}</h3>
          <div className="flex flex-wrap gap-2">
            {evento.details.split("·").map((d, i) => (
              <span
                key={i}
                className="inline-flex items-center rounded-full bg-accent/15 border border-accent/30 px-3 py-1 font-mono text-[11px] tracking-wide text-accent"
              >
                {d.trim()}
              </span>
            ))}
          </div>
          {evento.description && (
            <p className="text-sm text-muted-foreground leading-relaxed md:text-base">
              {evento.description}
            </p>
          )}
          {evento.url && (
            <a
              href={evento.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-2 self-start rounded-full bg-accent px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-accent-foreground transition hover:opacity-80"
            >
              {evento.urlLabel ?? "Confirmar presença"} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export function EventoSection({ eventos }: Props) {
  if (!eventos.length) return null;
  return (
    <section id="evento" className="mx-auto max-w-6xl px-5 py-8">
      <SectionHeader kicker="Agenda" title="Eventos" icon={PartyPopper} />
      <div className={`mt-8 grid gap-6 ${eventos.length > 1 ? "md:grid-cols-2" : ""}`}>
        {eventos.map((e) => <EventoCard key={e.title} evento={e} />)}
      </div>
    </section>
  );
}

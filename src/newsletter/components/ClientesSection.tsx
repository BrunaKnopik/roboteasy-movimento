import { Handshake } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { NewClientData } from "../types";

interface Props {
  newClient: NewClientData;
}

export function ClientesSection({ newClient }: Props) {
  return (
    <section id="clientes" className="mx-auto max-w-6xl px-5 py-8">
      <SectionHeader kicker="Contratos fechados" title="Bem-vindos à base" icon={Handshake} />
      <div className="mt-8">
        <article className="group relative overflow-hidden rounded-2xl glass transition hover:translate-y-[-2px] hover:shadow-accent">
          <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl transition group-hover:bg-accent/20" />
          <div className="relative grid gap-0 md:grid-cols-2">
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  {newClient.kicker}
                </span>
                <Handshake className="h-4 w-4 text-accent" />
              </div>
              <h3 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
                Bem-vindos,
                <br />
                <span className="text-gradient">{newClient.name}</span>
              </h3>
              <p className="mt-5 text-sm text-muted-foreground leading-relaxed md:text-base">
                {newClient.description}
              </p>
            </div>
            <div className="overflow-hidden rounded-b-2xl md:rounded-r-2xl md:rounded-bl-none">
              {newClient.videoSrc ? (
                <video
                  src={newClient.videoSrc}
                  controls
                  className="h-full w-full object-cover"
                  style={{ minHeight: "280px" }}
                />
              ) : newClient.imageSrc ? (
                <img
                  src={newClient.imageSrc}
                  alt={newClient.name}
                  className="h-full w-full object-cover"
                  style={{ minHeight: "280px" }}
                />
              ) : null}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

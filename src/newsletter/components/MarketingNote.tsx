interface Props {
  text: string;
}

export function MarketingNote({ text }: Props) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-8">
      <div className="relative overflow-hidden rounded-2xl glass p-8 md:p-12">
        <div className="absolute -top-16 -left-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative max-w-2xl mx-auto text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-accent">
            Uma nota do time de Marketing
          </span>
          <p className="mt-6 text-base text-muted-foreground leading-relaxed md:text-lg whitespace-pre-line">{text}</p>
        </div>
      </div>
    </section>
  );
}

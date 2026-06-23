import { Brain } from "lucide-react";
import logoRoboteasy from "@/assets/LOGO_ROBOTEASY_HORIZONTAL_BRANCA (1).png";

export function Header() {
  return (
    <header className="sticky top-0 z-50 glass">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#" className="flex items-center gap-2">
          <div className="relative">
            <div className="absolute inset-0 rounded-md bg-primary blur-md opacity-60" />
            <div className="relative grid h-8 w-8 place-items-center rounded-md bg-gradient-brand shadow-glow">
              <Brain className="h-4 w-4 text-primary-foreground" />
            </div>
          </div>
          <span className="font-display text-lg font-semibold tracking-tight uppercase">
            ROBOTEASY EM MOVIMENTO
          </span>
        </a>
        <nav className="hidden gap-6 text-sm text-muted-foreground md:flex">
          <a href="#visitas"  className="hover:text-foreground transition">Clientes</a>
          <a href="#midia"    className="hover:text-foreground transition">Mídia</a>
          <a href="#entregas" className="hover:text-foreground transition">Projetos</a>
          <a href="#mural"    className="hover:text-foreground transition">Time</a>
        </nav>
        <div className="flex items-center gap-4">
          <span className="hidden md:inline-flex items-center gap-1.5 rounded-full glass px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" /> Interno
          </span>
          <img src={logoRoboteasy} alt="Roboteasy" className="h-7 w-auto" />
        </div>
      </div>
    </header>
  );
}

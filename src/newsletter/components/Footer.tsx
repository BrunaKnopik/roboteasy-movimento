import { Mail } from "lucide-react";
import logoRoboteasy from "@/assets/LOGO_ROBOTEASY_HORIZONTAL_BRANCA (1).png";

export function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 md:flex-row">
        <div className="flex items-center gap-3">
          <img src={logoRoboteasy} alt="Roboteasy" className="h-6 w-auto opacity-80" />
          <span className="text-sm text-muted-foreground">· Comunicação interna · 2026</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <Mail className="h-3.5 w-3.5 text-accent" /> marketing@roboteasy.com.br
        </div>
      </div>
    </footer>
  );
}

import { ShieldAlert } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear() > 2026 ? new Date().getFullYear() : 2026;
  
  return (
    <footer className="border-t border-border mt-auto bg-card">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-primary" />
              <span className="font-bold text-base">SIPAA / 2º BAvEx</span>
            </div>
            <p className="text-muted-foreground max-w-xs leading-relaxed">
              Sistema de Investigação e Prevenção de Acidentes Aeronáuticos.<br/>
              Batalhão de Aviação do Exército.
            </p>
          </div>
          
          <div className="space-y-3">
            <h4 className="font-bold text-foreground uppercase tracking-wider text-xs">Acesso Rápido</h4>
            <ul className="space-y-2">
              <li><a href="/relprev" className="text-muted-foreground hover:text-accent transition-colors" data-testid="link-footer-relprev">Enviar RELPREV</a></li>
              <li><a href="/portal-notificacao" className="text-muted-foreground hover:text-accent transition-colors" data-testid="link-footer-notificacao">Portal Único de Notificação</a></li>
              <li><a href="/normas-cavex" className="text-muted-foreground hover:text-accent transition-colors" data-testid="link-footer-normas">Normas CAvEx</a></li>
            </ul>
          </div>
          
          <div className="space-y-3">
            <h4 className="font-bold text-foreground uppercase tracking-wider text-xs">Emergência</h4>
            <p className="text-destructive font-mono text-lg font-bold">193</p>
            <p className="text-muted-foreground">Contato CC2: (12) 3900-0000</p>
            <p className="text-muted-foreground">Frequência: 122.500 MHz</p>
          </div>
        </div>
        
        <div className="mt-12 pt-6 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {currentYear} SIPAA - Sistema de Investigação e Prevenção de Acidentes Aeronáuticos | 2º BAvEx.</p>
          <p className="font-mono opacity-50">CONFIDENCIAL / ACESSO RESTRITO</p>
        </div>
      </div>
    </footer>
  );
}

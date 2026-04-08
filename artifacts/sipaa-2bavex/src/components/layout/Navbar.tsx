import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ShieldAlert, Lock } from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Início" },
  { href: "/relprev", label: "RELPREV" },
  { href: "/fgr", label: "FGR" },
  { href: "/mapa-risco", label: "Mapa de Risco" },
  { href: "/portal-notificacao", label: "Portal Notificação" },
  { href: "/cuidados-acidente", label: "Ações Pós-Acidente" },
  { href: "/locais-abastecimento", label: "Abastecimento" },
  { href: "/memento-meteo", label: "Memento Meteo" },
  { href: "/fauna-aerodromos", label: "Reporte Fauna" },
  { href: "/normas-cavex", label: "Normas CAvEx" },
  { href: "/planeje-voo", label: "Planeje seu Voo" },
  { href: "/admin", label: "Admin", icon: true },
];

export function Navbar() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 group" data-testid="link-home">
          <div className="bg-primary p-2 rounded relative overflow-hidden flex items-center justify-center">
            <ShieldAlert className="w-5 h-5 text-primary-foreground relative z-10" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-lg tracking-wider text-foreground">SIPAA</span>
            <span className="text-[0.65rem] uppercase tracking-widest text-muted-foreground font-semibold">2º BAvEx</span>
          </div>
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          className="p-2 text-muted-foreground hover:text-foreground focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          data-testid="btn-mobile-menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="absolute top-16 left-0 w-full bg-background border-b border-border py-4 px-4 flex flex-col gap-2 shadow-xl z-50">
          {navItems.map((item) => (
            item.icon ? (
              <Link
                key={item.href}
                href={item.href}
                data-testid="link-mobile-nav-admin"
                className={`flex items-center gap-2 px-4 py-3 text-base font-semibold rounded-md transition-colors mt-1 ${
                  location === item.href
                    ? "bg-primary/20 text-primary border-l-2 border-primary"
                    : "text-primary/80 hover:text-primary hover:bg-primary/10 border border-primary/20"
                }`}
              >
                <Lock className="w-4 h-4" />
                {item.label}
              </Link>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                data-testid={`link-mobile-nav-${item.href.replace("/", "") || "home"}`}
                className={`px-4 py-3 text-base font-medium rounded-md transition-colors ${
                  location === item.href
                    ? "bg-accent/10 text-accent border-l-2 border-accent"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                {item.label}
              </Link>
            )
          ))}
        </div>
      )}
    </header>
  );
}

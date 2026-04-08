import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  FileText, ShieldAlert, Activity, BellRing, Ambulance,
  MapPin, CloudLightning, Bird, BookOpen, Map
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import heroBg from "@assets/Dark_textured_black_background_with_subtle_deep_gr_delpmaspu_1775686230596.png";

const quickLinks = [
  { href: "/relprev", label: "RELPREV", desc: "Relatório de Prevenção de Acidentes", icon: FileText, color: "text-amber-500" },
  { href: "/fgr", label: "FGR", desc: "Formulário de Gerenciamento de Risco", icon: Activity, color: "text-blue-400" },
  { href: "/mapa-risco", label: "Mapa de Risco", desc: "Visualização de zonas de risco", icon: MapPin, color: "text-red-400" },
  { href: "/portal-notificacao", label: "Notificações", desc: "Portal Único de Notificação", icon: BellRing, color: "text-amber-500" },
  { href: "/cuidados-acidente", label: "Ações Pós-Acidente", desc: "Primeira resposta e preservação", icon: Ambulance, color: "text-red-500" },
  { href: "/locais-abastecimento", label: "Abastecimento", desc: "Pontos de apoio", icon: Map, color: "text-blue-400" },
  { href: "/memento-meteo", label: "Meteorologia", desc: "Mínimos e limites", icon: CloudLightning, color: "text-gray-300" },
  { href: "/fauna-aerodromos", label: "Fauna", desc: "Reporte de risco de fauna", icon: Bird, color: "text-green-400" },
  { href: "/normas-cavex", label: "Normas", desc: "Documentação do CAvEx", icon: BookOpen, color: "text-gray-300" },
  { href: "/planeje-voo", label: "Planejamento", desc: "Checklist de voo", icon: ShieldAlert, color: "text-primary" },
];

export default function Home() {
  return (
    <div className="w-full">
      <section
        className="relative py-20 px-4 overflow-hidden border-b border-border"
        style={{
          backgroundImage: `linear-gradient(rgba(5,10,20,.72), rgba(5,10,20,.72)), url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(hsl(var(--primary)) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="container mx-auto max-w-5xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-6"
          >
            <div className="p-4 bg-primary/20 rounded-full mb-2 border border-primary/30">
              <ShieldAlert className="w-16 h-16 text-primary" />
            </div>
            <Badge variant="outline" className="text-primary font-mono tracking-widest border-primary/50">SISTEMA DE INVESTIGAÇÃO E PREVENÇÃO DE ACIDENTES AERONÁUTICOS</Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white uppercase">
              SIPAA <span className="text-primary">2º BAvEx</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              O instrumento primário para a preservação da capacidade de combate e salvaguarda de vidas no Batalhão Guerreiro. A segurança de voo é dever de todos.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 bg-destructive/10 border-b border-destructive/20">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex items-start gap-4">
            <BellRing className="w-6 h-6 text-destructive mt-1 shrink-0" />
            <div>
              <h3 className="font-bold text-destructive uppercase tracking-wider text-sm mb-1">Avisos de Segurança Ativos</h3>
              <p className="text-foreground/90 font-medium">Alerta Meteorológico: Formação de nevoeiro denso na TMA São José dos Campos previsto para as próximas 4 horas. Mínimos VFR suspensos.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold mb-8 uppercase tracking-wider flex items-center gap-2">
            <Activity className="text-primary" /> Painel de Operações
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <Link href={link.href} className="block h-full focus:outline-none" data-testid={`link-card-${link.label.toLowerCase()}`}>
                  <Card className="h-full hover:bg-secondary/50 transition-colors border-border/50 hover:border-primary/50 cursor-pointer group">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between mb-2">
                        <link.icon className={`w-8 h-8 ${link.color}`} />
                        <span className="font-mono text-xs text-muted-foreground group-hover:text-primary transition-colors">Acessar</span>
                      </div>
                      <CardTitle className="text-lg uppercase tracking-wide">{link.label}</CardTitle>
                      <CardDescription className="text-sm">{link.desc}</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

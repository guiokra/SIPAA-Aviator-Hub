import { motion } from "framer-motion";
import { MapPin, AlertTriangle, TrendingUp, Wind, CloudLightning, Eye, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const riskFactors = [
  {
    icon: CloudLightning,
    label: "Meteorologia",
    level: "Alto",
    levelColor: "text-orange-400 bg-orange-400/10 border-orange-400/30",
    desc: "Temporais no Vale do Paraíba. METAR indica CB em desenvolvimento entre SBAQ e SBTA.",
    details: ["Teto: 800ft AGL", "Visibilidade: 2000m", "Vento: 180/18KT com rajadas 28KT"],
  },
  {
    icon: TrendingUp,
    label: "Terreno",
    level: "Médio",
    levelColor: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
    desc: "Relevo acidentado na Serra da Mantiqueira. Atenção a cabos de alta tensão na rota.",
    details: ["Elevação máxima: 2.796 ft", "Cabos na rota: SIM (km 145)", "Vegetação densa: SIM"],
  },
  {
    icon: Eye,
    label: "Visibilidade",
    level: "Alto",
    levelColor: "text-orange-400 bg-orange-400/10 border-orange-400/30",
    desc: "Fumaça de incêndios florestais em Caçapava. Redução abrupta de visibilidade possível.",
    details: ["Vis atual: 4km", "Mínimo VFR: 5km", "Tendência: Piorando"],
  },
  {
    icon: Users,
    label: "Fadiga de Tripulação",
    level: "Baixo",
    levelColor: "text-green-400 bg-green-400/10 border-green-400/30",
    desc: "Tripulações com descanso adequado. TAWS dentro dos limites regulamentares.",
    details: ["Horas de voo hoje: 2.5h", "Descanso: 10h", "TAWS: <60"],
  },
  {
    icon: Wind,
    label: "Turbulência",
    level: "Médio",
    levelColor: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
    desc: "SIGMET ativo para turbulência moderada a severa entre FL050 e FL150.",
    details: ["SIGMET: WSBO02", "Altitude afetada: FL050-FL150", "Validade: até 2026/04/08 20:00Z"],
  },
  {
    icon: AlertTriangle,
    label: "Obstáculos",
    level: "Baixo",
    levelColor: "text-green-400 bg-green-400/10 border-green-400/30",
    desc: "NOTAMs publicados e integrados ao planejamento. Nenhuma restrição nova.",
    details: ["NOTAMs lidos: SIM", "Restrições ativas: 0", "Zonas proibidas: Nenhuma na rota"],
  },
];

const heatMapZones = [
  { label: "SBAQ - Araraquara", risk: "L", x: 15, y: 40 },
  { label: "SBTA - Taubaté", risk: "H", x: 75, y: 55 },
  { label: "SBSP - Guarulhos", risk: "M", x: 65, y: 70 },
  { label: "SBSS - São José RC", risk: "L", x: 70, y: 45 },
  { label: "SJK - São José dos Campos", risk: "E", x: 68, y: 60 },
  { label: "SBBU - Bauru", risk: "L", x: 20, y: 55 },
  { label: "SBCF - Campinas", risk: "M", x: 50, y: 65 },
];

const zoneColor: Record<string, string> = {
  E: "#dc2626",
  H: "#f97316",
  M: "#eab308",
  L: "#22c55e",
};

export default function MapaRisco() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container mx-auto p-4 md:p-8 max-w-5xl">
      <header className="mb-8 border-b border-border pb-4">
        <h1 className="text-3xl font-bold uppercase tracking-wider text-foreground flex items-center gap-3">
          <MapPin className="text-primary w-8 h-8" /> Mapa de Risco
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">Visualização de zonas e fatores de risco operacional — Atualizado em {new Date().toLocaleDateString('pt-BR')}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Heat Map Visual */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="px-4 py-3 border-b border-border flex items-center justify-between">
              <h2 className="font-bold uppercase text-sm tracking-wider text-muted-foreground">Área de Operação — 2º BAvEx</h2>
              <div className="flex gap-3 text-xs">
                {[{k:"E",l:"Extremo"},{k:"H",l:"Alto"},{k:"M",l:"Médio"},{k:"L",l:"Baixo"}].map(({k,l}) => (
                  <div key={k} className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full" style={{background: zoneColor[k]}}></div>
                    <span className="text-muted-foreground">{l}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-72 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden" data-testid="mapa-risco-visual">
              {/* Grid lines */}
              <svg className="absolute inset-0 w-full h-full opacity-10">
                {[20, 40, 60, 80].map(p => (
                  <g key={p}>
                    <line x1={`${p}%`} y1="0" x2={`${p}%`} y2="100%" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4,4"/>
                    <line x1="0" y1={`${p}%`} x2="100%" y2={`${p}%`} stroke="#94a3b8" strokeWidth="1" strokeDasharray="4,4"/>
                  </g>
                ))}
              </svg>
              {/* Risk zone blobs */}
              <div className="absolute" style={{left:'65%',top:'55%',width:'120px',height:'120px',transform:'translate(-50%,-50%)',background:'radial-gradient(circle, rgba(220,38,38,0.35) 0%, transparent 70%)',borderRadius:'50%'}}></div>
              <div className="absolute" style={{left:'72%',top:'48%',width:'100px',height:'100px',transform:'translate(-50%,-50%)',background:'radial-gradient(circle, rgba(249,115,22,0.3) 0%, transparent 70%)',borderRadius:'50%'}}></div>
              <div className="absolute" style={{left:'55%',top:'67%',width:'90px',height:'90px',transform:'translate(-50%,-50%)',background:'radial-gradient(circle, rgba(234,179,8,0.25) 0%, transparent 70%)',borderRadius:'50%'}}></div>

              {/* Aerodrome markers */}
              {heatMapZones.map((zone) => (
                <div
                  key={zone.label}
                  className="absolute flex flex-col items-center"
                  style={{ left: `${zone.x}%`, top: `${zone.y}%`, transform: 'translate(-50%,-50%)' }}
                  title={zone.label}
                >
                  <div
                    className="w-3 h-3 rounded-full border-2 border-white/40 shadow-lg cursor-pointer"
                    style={{ background: zoneColor[zone.risk] }}
                    data-testid={`map-zone-${zone.label.replace(/\s+/g,'-').toLowerCase()}`}
                  ></div>
                  <span className="text-[9px] text-white/70 mt-0.5 whitespace-nowrap hidden md:block">{zone.label.split(' - ')[0]}</span>
                </div>
              ))}
              <div className="absolute bottom-2 left-2 text-[10px] text-white/40 font-mono">ÁREA DE OPERAÇÃO | 2º BAvEx | SJC / SP</div>
            </div>
          </div>

          {/* Risk Factors */}
          <h2 className="text-xl font-bold uppercase text-primary border-l-4 border-primary pl-3">Fatores de Risco Ativos</h2>
          <div className="space-y-3">
            {riskFactors.map((f) => (
              <div key={f.label} className={`border rounded-lg p-4 ${f.levelColor}`} data-testid={`risk-factor-${f.label.toLowerCase().replace(/\s+/g,'-')}`}>
                <div className="flex items-start gap-3">
                  <f.icon className="w-5 h-5 mt-0.5 shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold uppercase text-sm tracking-wide">{f.label}</h3>
                      <span className="text-xs font-bold px-2 py-0.5 rounded border border-current uppercase">{f.level}</span>
                    </div>
                    <p className="text-sm opacity-90 mb-2">{f.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {f.details.map((d) => (
                        <span key={d} className="text-xs font-mono bg-black/20 px-2 py-0.5 rounded">{d}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-wider text-muted-foreground">Aeródromos na Área</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {heatMapZones.map((z) => (
                <div key={z.label} className="flex items-center justify-between text-sm">
                  <span>{z.label}</span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded" style={{background: zoneColor[z.risk]+'33', color: zoneColor[z.risk], border: `1px solid ${zoneColor[z.risk]}55`}}>
                    {z.risk}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-destructive/30 bg-destructive/5">
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-wider text-destructive">Alertas Ativos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex gap-2 items-start">
                <AlertTriangle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                <p className="text-foreground/80">SIGMET WSBO02 — Turbulência Severa FL050-FL150</p>
              </div>
              <div className="flex gap-2 items-start">
                <AlertTriangle className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <p className="text-foreground/80">NOTAM B1234/26 — TFR ativa Área Restrita EBA201</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-xs text-muted-foreground space-y-2">
              <p className="font-bold uppercase text-foreground/60 tracking-wider">Legenda</p>
              <p><strong className="text-red-400">E – Extremo:</strong> Missão proibida</p>
              <p><strong className="text-orange-400">H – Alto:</strong> Aprovação CMD</p>
              <p><strong className="text-yellow-400">M – Médio:</strong> Aprovação P/3</p>
              <p><strong className="text-green-400">L – Baixo:</strong> Aprovação CA</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}

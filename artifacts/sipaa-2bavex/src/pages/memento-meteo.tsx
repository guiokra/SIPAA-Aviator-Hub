import { motion } from "framer-motion";
import { CloudLightning, Wind, Eye, Thermometer, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const vfrMinimums = [
  { phase: "Decolagem", ceiling: "300 ft AGL", vis: "1.500 m", wind: "25 KT" },
  { phase: "Cruzeiro", ceiling: "500 ft AGL", vis: "3.000 m", wind: "30 KT" },
  { phase: "Aproximação", ceiling: "300 ft AGL", vis: "1.500 m", wind: "25 KT" },
  { phase: "Hover / Rapel", ceiling: "500 ft AGL", vis: "5.000 m", wind: "20 KT" },
  { phase: "NVG", ceiling: "1.000 ft AGL", vis: "3.000 m", wind: "25 KT" },
  { phase: "Operação em Montanha", ceiling: "1.500 ft AGL", vis: "5.000 m", wind: "20 KT" },
];

const metarDecoder: Array<{ code: string; desc: string }> = [
  { code: "CAVOK", desc: "Teto e visibilidade OK (vis >10km, sem nuvens abaixo 5.000ft, sem precipitação)" },
  { code: "SKC", desc: "Céu limpo (sem nuvens)" },
  { code: "FEW", desc: "Poucas nuvens (1/8 a 2/8 de cobertura)" },
  { code: "SCT", desc: "Parcialmente nublado (3/8 a 4/8)" },
  { code: "BKN", desc: "Nublado (5/8 a 7/8) — pode limitar VFR" },
  { code: "OVC", desc: "Encoberto (8/8) — limita ou impede VFR" },
  { code: "BR", desc: "Névoa úmida — reduz visibilidade" },
  { code: "FG", desc: "Nevoeiro — visibilidade <1km" },
  { code: "TS", desc: "Tempestade elétrica — voo proibido" },
  { code: "SH", desc: "Aguaceiro — chuva convectiva" },
  { code: "FZRA", desc: "Chuva engelante — gelo em aeronave" },
  { code: "CB", desc: "Cumulonimbus — área proibida" },
  { code: "TCU", desc: "Towering Cumulus — risco de CB" },
  { code: "VRB", desc: "Vento variável" },
  { code: "TEMPO", desc: "Condições temporárias previstas" },
  { code: "BECMG", desc: "Mudança gradual prevista" },
];

const windLimits = [
  { aircraft: "EC725 Cougar", crosswind: "25 KT", tailwind: "10 KT", hover: "35 KT" },
  { aircraft: "AS550 Fennec", crosswind: "20 KT", tailwind: "8 KT", hover: "30 KT" },
  { aircraft: "H125 Esquilo", crosswind: "18 KT", tailwind: "8 KT", hover: "28 KT" },
];

const sigmetTypes = [
  { code: "WS", desc: "Turbulência severa em altitude" },
  { code: "WV", desc: "Rotor vulcânico" },
  { code: "WC", desc: "Ciclone tropical" },
  { code: "WA", desc: "Turbulência em baixa altitude" },
  { code: "WB", desc: "Icing (engelamento)" },
  { code: "WO", desc: "Tempestade elétrica" },
];

export default function MementoMeteo() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container mx-auto p-4 md:p-8 max-w-5xl">
      <header className="mb-8 border-b border-border pb-4">
        <h1 className="text-3xl font-bold uppercase tracking-wider text-foreground flex items-center gap-3">
          <CloudLightning className="text-primary w-8 h-8" /> Memento Meteorológico
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">Referência rápida de mínimos e limites operacionais meteorológicos</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* VFR Minimums Table */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold uppercase text-primary border-l-4 border-primary pl-3 flex items-center gap-2">
              <Eye className="w-5 h-5" /> Mínimos VFR — 2º BAvEx
            </h2>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-secondary">
                    <th className="p-3 text-left font-bold text-muted-foreground uppercase text-xs tracking-wider">Fase de Voo</th>
                    <th className="p-3 text-center font-bold text-muted-foreground uppercase text-xs tracking-wider">Teto Mín.</th>
                    <th className="p-3 text-center font-bold text-muted-foreground uppercase text-xs tracking-wider">Visib. Mín.</th>
                    <th className="p-3 text-center font-bold text-muted-foreground uppercase text-xs tracking-wider">Vento Máx.</th>
                  </tr>
                </thead>
                <tbody>
                  {vfrMinimums.map((row, i) => (
                    <tr key={i} className={`border-t border-border ${i % 2 === 0 ? '' : 'bg-card/40'}`} data-testid={`vfr-row-${row.phase.toLowerCase().replace(/\s+/g,'-').replace(/\//g,'-')}`}>
                      <td className="p-3 font-semibold">{row.phase}</td>
                      <td className="p-3 text-center font-mono text-accent">{row.ceiling}</td>
                      <td className="p-3 text-center font-mono text-accent">{row.vis}</td>
                      <td className="p-3 text-center font-mono text-primary font-bold">{row.wind}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted-foreground">* Mínimos regulamentares do 2º BAvEx. Consulte as NPO vigentes para condições específicas de missão.</p>
          </section>

          {/* Wind Limits */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold uppercase text-primary border-l-4 border-primary pl-3 flex items-center gap-2">
              <Wind className="w-5 h-5" /> Limites de Vento por Aeronave
            </h2>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-secondary">
                    <th className="p-3 text-left font-bold text-muted-foreground uppercase text-xs tracking-wider">Aeronave</th>
                    <th className="p-3 text-center font-bold text-muted-foreground uppercase text-xs tracking-wider">Vento de Través</th>
                    <th className="p-3 text-center font-bold text-muted-foreground uppercase text-xs tracking-wider">Vento de Cauda</th>
                    <th className="p-3 text-center font-bold text-muted-foreground uppercase text-xs tracking-wider">Hover Máx.</th>
                  </tr>
                </thead>
                <tbody>
                  {windLimits.map((row, i) => (
                    <tr key={i} className={`border-t border-border ${i % 2 === 0 ? '' : 'bg-card/40'}`}>
                      <td className="p-3 font-bold text-primary">{row.aircraft}</td>
                      <td className="p-3 text-center font-mono">{row.crosswind}</td>
                      <td className="p-3 text-center font-mono">{row.tailwind}</td>
                      <td className="p-3 text-center font-mono text-green-400">{row.hover}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* METAR Decoder */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold uppercase text-primary border-l-4 border-primary pl-3">Decodificador METAR / TAF</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {metarDecoder.map((item) => (
                <div key={item.code} className="flex gap-3 bg-card border border-border rounded p-3" data-testid={`metar-code-${item.code}`}>
                  <span className="font-mono font-bold text-primary text-sm w-14 shrink-0">{item.code}</span>
                  <span className="text-sm text-muted-foreground">{item.desc}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <Card className="border-destructive/30 bg-destructive/5">
            <CardHeader>
              <CardTitle className="text-sm uppercase flex items-center gap-2 text-destructive">
                <AlertTriangle className="w-4 h-4" /> Condições Proibitivas
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              {[
                "Raios ativos no raio de 30 nm",
                "Engelamento (FZRA, FZFG)",
                "Visibilidade < 1.500 m",
                "Teto < 300 ft AGL",
                "Tornado / Waterspout",
                "Cumulonimbus na rota",
                "Turbulência severa ativa",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <span className="text-destructive font-bold shrink-0">×</span>
                  <span>{item}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm uppercase text-muted-foreground">Tipos de SIGMET</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {sigmetTypes.map((s) => (
                <div key={s.code} className="flex gap-2 text-sm">
                  <span className="font-mono font-bold text-accent w-8 shrink-0">{s.code}</span>
                  <span className="text-muted-foreground">{s.desc}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm uppercase text-muted-foreground flex items-center gap-2">
                <Thermometer className="w-4 h-4" /> Fontes de Briefing
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              {[
                { label: "REDEMET", url: "redemet.decea.gov.br" },
                { label: "AISWEB", url: "aisweb.decea.mil.br" },
                { label: "SISDABRA", url: "sisdabra.decea.mil.br" },
                { label: "INMET", url: "inmet.gov.br" },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between">
                  <span className="font-bold">{s.label}</span>
                  <span className="text-xs text-muted-foreground font-mono">{s.url}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}

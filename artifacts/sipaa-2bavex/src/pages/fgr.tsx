import { motion } from "framer-motion";
import { Activity, Download, AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const riskMatrix = [
  { prob: "Alta", sev1: "H", sev2: "E", sev3: "E", sev4: "E" },
  { prob: "Média", sev1: "M", sev2: "H", sev3: "E", sev4: "E" },
  { prob: "Baixa", sev1: "L", sev2: "M", sev3: "H", sev4: "E" },
  { prob: "Improvável", sev1: "L", sev2: "L", sev3: "M", sev4: "H" },
];

const riskColor: Record<string, string> = {
  E: "bg-red-700 text-white font-bold",
  H: "bg-orange-500 text-white font-bold",
  M: "bg-yellow-500 text-black font-bold",
  L: "bg-green-600 text-white font-bold",
};

const riskLabel: Record<string, string> = {
  E: "Extremo",
  H: "Alto",
  M: "Médio",
  L: "Baixo",
};

export default function Fgr() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container mx-auto p-4 md:p-8 max-w-5xl">
      <header className="mb-8 border-b border-border pb-4">
        <h1 className="text-3xl font-bold uppercase tracking-wider text-foreground flex items-center gap-3">
          <Activity className="text-primary w-8 h-8" /> FGR
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">Formulário de Gerenciamento de Risco</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="space-y-4">
            <h2 className="text-xl font-bold uppercase text-primary border-l-4 border-primary pl-3">O que é o FGR?</h2>
            <div className="bg-card p-6 border border-border rounded-lg space-y-3 text-foreground/90 leading-relaxed">
              <p>O Formulário de Gerenciamento de Risco (FGR) é a ferramenta operacional que permite identificar, avaliar e mitigar os riscos associados a uma missão aérea antes de sua execução.</p>
              <p>Seu preenchimento é <strong className="text-primary">obrigatório</strong> para toda missão de voo do 2º BAvEx, devendo ser aprovado pela cadeia de comando designada antes do início das operações.</p>
              <div className="flex items-start gap-3 bg-accent/10 p-4 rounded border border-accent/30">
                <Info className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <p className="text-sm">O FGR deve ser revisado sempre que houver mudança significativa nas condições da missão (meteorologia, tripulação, aeronave ou ambiente).</p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold uppercase text-primary border-l-4 border-primary pl-3">Matriz de Avaliação de Risco</h2>
            <p className="text-sm text-muted-foreground">Probabilidade vs. Severidade das Consequências</p>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-secondary">
                    <th className="p-3 text-left font-bold text-muted-foreground uppercase tracking-wider">Probabilidade</th>
                    <th className="p-3 text-center font-bold text-muted-foreground uppercase tracking-wider">Negligível</th>
                    <th className="p-3 text-center font-bold text-muted-foreground uppercase tracking-wider">Marginal</th>
                    <th className="p-3 text-center font-bold text-muted-foreground uppercase tracking-wider">Crítica</th>
                    <th className="p-3 text-center font-bold text-muted-foreground uppercase tracking-wider">Catastrófica</th>
                  </tr>
                </thead>
                <tbody>
                  {riskMatrix.map((row, i) => (
                    <tr key={i} className="border-t border-border">
                      <td className="p-3 font-semibold">{row.prob}</td>
                      {[row.sev1, row.sev2, row.sev3, row.sev4].map((cell, j) => (
                        <td key={j} className="p-3 text-center">
                          <span className={`inline-block px-3 py-1 rounded text-xs ${riskColor[cell]}`} title={riskLabel[cell]}>
                            {cell}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
              {Object.entries(riskLabel).map(([k, v]) => (
                <div key={k} className="flex items-center gap-2">
                  <span className={`inline-block w-6 h-6 rounded text-center text-xs flex items-center justify-center ${riskColor[k]}`}>{k}</span>
                  <span className="text-sm text-muted-foreground">{v}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold uppercase text-primary border-l-4 border-primary pl-3">Fatores de Risco Avaliados</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { title: "Tripulação (PAVE)", desc: "Experiência, saúde, fadiga, pressão psicológica e recência operacional." },
                { title: "Aeronave", desc: "Estado de aeronavegabilidade, sistemas, combustível e limitações." },
                { title: "Ambiente", desc: "Meteorologia, terreno, iluminação ambiente (NVG), obstáculos e NOTAMs." },
                { title: "Operação Externa", desc: "ATC, suporte em solo, comunicações e aeródromo de destino." },
              ].map((f) => (
                <div key={f.title} className="flex gap-3 bg-card border border-border p-4 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-sm uppercase">{f.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <Card className="border-primary/50 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-lg uppercase text-primary">Formulários</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase" data-testid="btn-download-fgr">
                <Download className="w-4 h-4" /> FGR Padrão (PDF)
              </Button>
              <Button variant="outline" className="w-full gap-2" data-testid="btn-download-fgr-nvg">
                <Download className="w-4 h-4" /> FGR Missão NVG (PDF)
              </Button>
              <Button variant="outline" className="w-full gap-2" data-testid="btn-download-fgr-sarp">
                <Download className="w-4 h-4" /> FGR SARP/SAR (PDF)
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg uppercase">Código de Cores</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <span><strong className="text-red-400">Extremo (E):</strong> Missão cancelada. Aprovação CMD.</span>
              </div>
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-400" />
                <span><strong className="text-orange-400">Alto (H):</strong> Requer aprovação do comandante do batalhão.</span>
              </div>
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-yellow-400" />
                <span><strong className="text-yellow-400">Médio (M):</strong> Requer aprovação do comandante de pelotão.</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span><strong className="text-green-400">Baixo (L):</strong> Aprovado pelo comandante de aeronave.</span>
              </div>
            </CardContent>
          </Card>

          <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4">
            <p className="text-xs text-destructive font-bold uppercase tracking-wider mb-1">Atenção</p>
            <p className="text-xs text-foreground/80">Um único fator com risco <Badge variant="destructive" className="text-[10px] py-0">Extremo</Badge> cancela automaticamente a missão, independentemente dos demais fatores.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";
import { Bird, Send, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const mockReports = [
  {
    id: "FAUNA-2026-008",
    date: "02/04/2026",
    aerodrome: "SBSJ",
    species: "Urubu-de-cabeça-preta",
    qty: "12 indivíduos",
    phase: "Aproximação Final",
    damage: "Sem dano",
    status: "Registrado",
  },
  {
    id: "FAUNA-2026-007",
    date: "28/03/2026",
    aerodrome: "SBTA",
    species: "Não identificado",
    qty: "1 indivíduo",
    phase: "Decolagem",
    damage: "Impacto no rotor de cauda",
    status: "Investigando",
  },
  {
    id: "FAUNA-2026-006",
    date: "15/03/2026",
    aerodrome: "SBAQ",
    species: "Quero-quero",
    qty: "4 indivíduos",
    phase: "Táxi",
    damage: "Sem dano",
    status: "Concluído",
  },
];

const riskAnimals = [
  { name: "Urubu / Gavião", risk: "Alto", reason: "Grandes, voam em grupos, termais elevadas" },
  { name: "Garça", risk: "Alto", reason: "Grande envergadura, voo lento, difícil visibilidade" },
  { name: "Quero-quero", risk: "Médio", reason: "Nidifica em pistas, territorial, baixa altitude" },
  { name: "Andorinha", risk: "Baixo", reason: "Pequena, mas voa em bandos densos" },
  { name: "Pomba", risk: "Médio", reason: "Muito abundante, voo previsível" },
  { name: "Capivara / Javali", risk: "Alto", reason: "Mamíferos terrestres, colisão no táxi" },
];

export default function FaunaAerodromos() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    date: "", aerodrome: "", aircraft: "", species: "", qty: "", phase: "", damage: ""
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container mx-auto p-4 md:p-8 max-w-5xl">
      <header className="mb-8 border-b border-border pb-4">
        <h1 className="text-3xl font-bold uppercase tracking-wider text-foreground flex items-center gap-3">
          <Bird className="text-primary w-8 h-8" /> Reporte de Fauna em Aeródromos
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">Notificação de riscos e colisões com fauna em aeródromos exclusivamente militares</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Report Form */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold uppercase text-primary border-l-4 border-primary pl-3">Registrar Ocorrência de Fauna</h2>
            {submitted ? (
              <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6 flex items-center gap-4" data-testid="form-success">
                <CheckCircle2 className="w-8 h-8 text-green-400 shrink-0" />
                <div>
                  <p className="font-bold text-green-400 uppercase">Reporte Enviado com Sucesso</p>
                  <p className="text-sm text-muted-foreground mt-1">Número de protocolo: FAUNA-2026-{String(Math.floor(Math.random() * 900) + 100)}</p>
                  <Button variant="outline" className="mt-3 text-xs" onClick={() => setSubmitted(false)} data-testid="btn-novo-reporte">Novo Reporte</Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-card border border-border rounded-lg p-6 space-y-4" data-testid="form-fauna">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="text-xs uppercase font-bold tracking-wider text-muted-foreground">Data e Hora</Label>
                    <Input id="date" name="date" type="datetime-local" value={form.date} onChange={handleChange} required className="bg-background" data-testid="input-date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="aerodrome" className="text-xs uppercase font-bold tracking-wider text-muted-foreground">Aeródromo (ICAO)</Label>
                    <Input id="aerodrome" name="aerodrome" placeholder="SBSJ" value={form.aerodrome} onChange={handleChange} required className="bg-background font-mono uppercase" data-testid="input-aerodrome" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="aircraft" className="text-xs uppercase font-bold tracking-wider text-muted-foreground">Aeronave (Matrícula)</Label>
                    <Input id="aircraft" name="aircraft" placeholder="EB-2000" value={form.aircraft} onChange={handleChange} required className="bg-background font-mono uppercase" data-testid="input-aircraft" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="species" className="text-xs uppercase font-bold tracking-wider text-muted-foreground">Espécie / Fauna</Label>
                    <Input id="species" name="species" placeholder="Urubu, Garça, Capivara..." value={form.species} onChange={handleChange} required className="bg-background" data-testid="input-species" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="qty" className="text-xs uppercase font-bold tracking-wider text-muted-foreground">Quantidade</Label>
                    <Input id="qty" name="qty" placeholder="Ex: 3 indivíduos" value={form.qty} onChange={handleChange} required className="bg-background" data-testid="input-qty" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phase" className="text-xs uppercase font-bold tracking-wider text-muted-foreground">Fase do Voo</Label>
                    <Input id="phase" name="phase" placeholder="Decolagem, Aproximação..." value={form.phase} onChange={handleChange} required className="bg-background" data-testid="input-phase" />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="damage" className="text-xs uppercase font-bold tracking-wider text-muted-foreground">Danos Observados</Label>
                    <Input id="damage" name="damage" placeholder="Sem dano / Impacto em motor / Dano estrutural..." value={form.damage} onChange={handleChange} required className="bg-background" data-testid="input-damage" />
                  </div>
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase gap-2" data-testid="btn-submit-fauna">
                  <Send className="w-4 h-4" /> Enviar Reporte
                </Button>
              </form>
            )}
          </section>

          {/* Recent Reports */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold uppercase text-primary border-l-4 border-primary pl-3">Registros Recentes</h2>
            <div className="space-y-3">
              {mockReports.map((r) => (
                <Card key={r.id} className="bg-card/50">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-primary">{r.id}</span>
                        <Badge variant="outline" className="text-[10px]">{r.aerodrome}</Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">{r.date}</div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div><span className="text-muted-foreground text-xs">Espécie:</span><p className="font-medium">{r.species}</p></div>
                      <div><span className="text-muted-foreground text-xs">Quantidade:</span><p className="font-medium">{r.qty}</p></div>
                      <div><span className="text-muted-foreground text-xs">Fase:</span><p className="font-medium">{r.phase}</p></div>
                      <div><span className="text-muted-foreground text-xs">Dano:</span><p className={`font-medium ${r.damage !== 'Sem dano' ? 'text-destructive' : 'text-green-400'}`}>{r.damage}</p></div>
                    </div>
                    <div className="mt-2 pt-2 border-t border-border/40 flex justify-end">
                      <Badge variant={r.status === "Investigando" ? "default" : "secondary"} className="text-[10px]">{r.status}</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-primary" /> Espécies de Maior Risco
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {riskAnimals.map((a) => (
                <div key={a.name} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{a.name}</span>
                    <Badge
                      variant={a.risk === "Alto" ? "destructive" : a.risk === "Médio" ? "default" : "secondary"}
                      className="text-[10px]"
                    >
                      {a.risk}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{a.reason}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="bg-card border border-border rounded-lg p-4 text-xs text-muted-foreground space-y-2">
            <p className="font-bold text-foreground/70 uppercase tracking-wider">Bases Legais</p>
            <p>RBAC 153 — Aeródromos</p>
            <p>IS 153.208-001 — Fauna Aeroportuária</p>
            <p>MCA 58-2 — Manual Brasileiro de Criação e Manutenção do SGS</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

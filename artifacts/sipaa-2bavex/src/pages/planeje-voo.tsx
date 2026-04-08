import { useState } from "react";
import { motion } from "framer-motion";
import { Plane, CheckSquare, Square, RefreshCw, AlertTriangle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type CheckItem = {
  id: string;
  text: string;
  mandatory: boolean;
  notes?: string;
};

type CheckSection = {
  id: string;
  title: string;
  icon: string;
  items: CheckItem[];
};

const checklistSections: CheckSection[] = [
  {
    id: "met",
    title: "1. Briefing Meteorológico",
    icon: "MET",
    items: [
      { id: "met-1", text: "Verificar METAR dos aeródromos de origem, destino e alternativo", mandatory: true },
      { id: "met-2", text: "Verificar TAF para o período da missão (+2h)", mandatory: true },
      { id: "met-3", text: "Verificar SIGMETs e AIRMETs ativos na rota", mandatory: true },
      { id: "met-4", text: "Verificar carta de vento significativo (SWC)", mandatory: false },
      { id: "met-5", text: "Verificar relatórios PIREPs de tripulações anteriores", mandatory: false },
      { id: "met-6", text: "Confirmar condições VFR dentro dos mínimos da NPO vigente", mandatory: true },
    ],
  },
  {
    id: "notam",
    title: "2. NOTAMs e Espaço Aéreo",
    icon: "AIP",
    items: [
      { id: "notam-1", text: "Consultar NOTAMs de origem, destino e alternativo (AISWEB)", mandatory: true },
      { id: "notam-2", text: "Verificar restrições de espaço aéreo (TFRs, zonas proibidas)", mandatory: true },
      { id: "notam-3", text: "Consultar NOTAMs de rota para obstáculos e restrições", mandatory: true },
      { id: "notam-4", text: "Verificar frequências de ATC e procedimentos de contato", mandatory: false },
    ],
  },
  {
    id: "fgr",
    title: "3. Gerenciamento de Risco (FGR)",
    icon: "FGR",
    items: [
      { id: "fgr-1", text: "Preencher Formulário de Gerenciamento de Risco (FGR)", mandatory: true },
      { id: "fgr-2", text: "Submeter FGR para aprovação conforme nível de risco", mandatory: true },
      { id: "fgr-3", text: "Definir critérios de cancelamento (Go/No-Go)", mandatory: true },
      { id: "fgr-4", text: "Identificar rotas alternativas em caso de deterioração MET", mandatory: false },
    ],
  },
  {
    id: "crew",
    title: "4. Condição da Tripulação",
    icon: "CREW",
    items: [
      { id: "crew-1", text: "Verificar recência operacional de todos os tripulantes", mandatory: true },
      { id: "crew-2", text: "Confirmar descanso mínimo (10h antes do voo)", mandatory: true },
      { id: "crew-3", text: "Verificar TAWS (tempo acumulado de trabalho sem sono)", mandatory: true },
      { id: "crew-4", text: "Verificar validade de exames médicos e habilitações", mandatory: true },
      { id: "crew-5", text: "Confirmar ausência de uso de medicamentos incompatíveis", mandatory: true },
    ],
  },
  {
    id: "aircraft",
    title: "5. Aeronave e Documentação",
    icon: "A/C",
    items: [
      { id: "ac-1", text: "Verificar status de aeronavegabilidade no SIGEA", mandatory: true },
      { id: "ac-2", text: "Verificar validade do Certificado de Aeronavegabilidade (CA)", mandatory: true },
      { id: "ac-3", text: "Verificar ABT (caderneta de bordo) — últimas entradas", mandatory: true },
      { id: "ac-4", text: "Calcular peso e balanceamento (W&B) para a missão", mandatory: true },
      { id: "ac-5", text: "Verificar estoque de combustível e cálculo de consumo", mandatory: true },
      { id: "ac-6", text: "Confirmar equipamentos de emergência a bordo (ELT, survival kit)", mandatory: false },
    ],
  },
  {
    id: "route",
    title: "6. Planejamento de Rota",
    icon: "NAV",
    items: [
      { id: "route-1", text: "Traçar rota no sistema de gerenciamento de voo", mandatory: true },
      { id: "route-2", text: "Identificar pontos de reabastecimento ao longo da rota", mandatory: false },
      { id: "route-3", text: "Definir aeródromo alternativo e combustível para alternativa", mandatory: true },
      { id: "route-4", text: "Calcular tempo total de missão e autonomia", mandatory: true },
      { id: "route-5", text: "Registrar plano de voo no SISGAAV ou ATC", mandatory: true },
    ],
  },
];

export default function PlanejeVoo() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  function toggle(id: string) {
    setChecked(c => ({ ...c, [id]: !c[id] }));
  }

  function reset() {
    setChecked({});
  }

  const allItems = checklistSections.flatMap(s => s.items);
  const mandatoryItems = allItems.filter(i => i.mandatory);
  const completedAll = allItems.filter(i => checked[i.id]).length;
  const completedMandatory = mandatoryItems.filter(i => checked[i.id]).length;
  const allMandatoryDone = completedMandatory === mandatoryItems.length;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container mx-auto p-4 md:p-8 max-w-5xl">
      <header className="mb-8 border-b border-border pb-4">
        <h1 className="text-3xl font-bold uppercase tracking-wider text-foreground flex items-center gap-3">
          <Plane className="text-primary w-8 h-8" /> Planeje seu Voo
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">Checklist de planejamento pré-voo para operações do 2º BAvEx</p>
      </header>

      {/* Progress */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <p className="text-3xl font-bold font-mono text-primary">{completedMandatory}/{mandatoryItems.length}</p>
          <p className="text-xs text-muted-foreground mt-1 uppercase">Obrigatórios</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <p className="text-3xl font-bold font-mono text-accent">{completedAll}/{allItems.length}</p>
          <p className="text-xs text-muted-foreground mt-1 uppercase">Total</p>
        </div>
        <div className={`border rounded-lg p-4 text-center ${allMandatoryDone ? 'bg-green-900/20 border-green-500/30' : 'bg-destructive/10 border-destructive/30'}`}>
          <p className={`text-lg font-bold uppercase ${allMandatoryDone ? 'text-green-400' : 'text-destructive'}`}>
            {allMandatoryDone ? 'GO' : 'NO-GO'}
          </p>
          <p className="text-xs text-muted-foreground mt-1 uppercase">Status da Missão</p>
        </div>
      </div>

      {!allMandatoryDone && (
        <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4 flex gap-3 mb-6">
          <AlertTriangle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
          <p className="text-sm text-foreground/90">Itens obrigatórios pendentes: {mandatoryItems.length - completedMandatory} item(ns). Todos os itens marcados com <span className="text-primary font-bold">*</span> devem ser verificados antes do voo.</p>
        </div>
      )}

      {allMandatoryDone && (
        <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4 flex gap-3 mb-6">
          <CheckSquare className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
          <p className="text-sm font-bold text-green-400">Todos os itens obrigatórios verificados. Missão aprovada para execução.</p>
        </div>
      )}

      <div className="space-y-4 mb-6">
        {checklistSections.map((section, si) => (
          <motion.div
            key={section.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: si * 0.05 }}
          >
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between text-base">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="font-mono text-[10px] text-primary border-primary/50">{section.icon}</Badge>
                    <span className="uppercase tracking-wide">{section.title}</span>
                  </div>
                  <span className="text-xs font-normal text-muted-foreground">
                    {section.items.filter(i => checked[i.id]).length}/{section.items.length}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 space-y-2">
                {section.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => toggle(item.id)}
                    className="w-full flex items-start gap-3 text-left p-2 rounded hover:bg-secondary/30 transition-colors group"
                    data-testid={`check-${item.id}`}
                  >
                    {checked[item.id] ? (
                      <CheckSquare className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5 group-hover:text-foreground" />
                    )}
                    <div className="flex-1">
                      <span className={`text-sm ${checked[item.id] ? 'line-through text-muted-foreground' : 'text-foreground/90'}`}>
                        {item.text}
                        {item.mandatory && <span className="text-primary ml-1 font-bold">*</span>}
                      </span>
                    </div>
                    {item.mandatory && !checked[item.id] && (
                      <Badge variant="destructive" className="text-[9px] py-0 shrink-0">Obrig.</Badge>
                    )}
                  </button>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Info className="w-4 h-4" />
          <span>Itens marcados com <strong className="text-primary">*</strong> são obrigatórios para autorização do voo.</span>
        </div>
        <Button
          variant="outline"
          onClick={reset}
          className="gap-2"
          data-testid="btn-reset-checklist"
        >
          <RefreshCw className="w-4 h-4" /> Reiniciar Checklist
        </Button>
      </div>
    </motion.div>
  );
}

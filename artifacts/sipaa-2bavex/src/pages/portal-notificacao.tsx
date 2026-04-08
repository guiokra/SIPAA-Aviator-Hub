import { motion } from "framer-motion";
import { BellRing, ExternalLink, Clock, CheckCircle2, AlertCircle, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const notificationTypes = [
  {
    title: "Acidente Aeronáutico",
    desc: "Evento com morte, lesão grave ou dano substancial à aeronave. Notificação imediata obrigatória ao CENIPA.",
    severity: "Imediata",
    severityColor: "destructive" as const,
    prazo: "Imediato",
  },
  {
    title: "Incidente Grave",
    desc: "Ocorrência que indica potencial para acidente. Quase colisão, perda de controle, falha de sistema crítico.",
    severity: "Urgente",
    severityColor: "default" as const,
    prazo: "24 horas",
  },
  {
    title: "Incidente",
    desc: "Ocorrência associada à operação que afeta a segurança mas não configura incidente grave.",
    severity: "Normal",
    severityColor: "secondary" as const,
    prazo: "72 horas",
  },
  {
    title: "Irregularidade Operacional",
    desc: "Desvio em relação a um procedimento ou norma que não resultou em incidente.",
    severity: "Rotina",
    severityColor: "secondary" as const,
    prazo: "7 dias",
  },
];

const mockNotifications = [
  { id: "NOT-2026-012", tipo: "Incidente", data: "05/04/2026", desc: "Pane hidráulica no EC725 — aterragem de precaução em SBAQ.", status: "Em Análise" },
  { id: "NOT-2026-011", tipo: "Incidente Grave", data: "01/04/2026", desc: "Quase colisão com aeronave civil não cooperativa na TMA São José dos Campos.", status: "Em Investigação" },
  { id: "NOT-2026-010", tipo: "Irregularidade", data: "25/03/2026", desc: "Desvio não autorizado de rota por condições meteorológicas imprevistas.", status: "Concluído" },
];

export default function PortalNotificacao() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container mx-auto p-4 md:p-8 max-w-5xl">
      <header className="mb-8 border-b border-border pb-4">
        <h1 className="text-3xl font-bold uppercase tracking-wider text-foreground flex items-center gap-3">
          <BellRing className="text-primary w-8 h-8" /> Portal Único de Notificação
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">Sistema integrado de notificação de ocorrências aeronáuticas</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="space-y-4">
            <h2 className="text-xl font-bold uppercase text-primary border-l-4 border-primary pl-3">Tipos de Notificação</h2>
            <div className="space-y-3">
              {notificationTypes.map((n) => (
                <div key={n.title} className="bg-card border border-border rounded-lg p-4" data-testid={`notif-type-${n.title.toLowerCase().replace(/\s+/g,'-')}`}>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-bold uppercase text-sm">{n.title}</h3>
                    <div className="flex gap-2 shrink-0">
                      <Badge variant={n.severityColor} className="text-[10px]">{n.severity}</Badge>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {n.prazo}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{n.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold uppercase text-primary border-l-4 border-primary pl-3">Notificações Recentes</h2>
            <div className="space-y-3">
              {mockNotifications.map((n) => (
                <Card key={n.id} className="bg-card/50">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-primary">{n.id}</span>
                        <Badge variant="outline" className="text-[10px]">{n.tipo}</Badge>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        {n.status === "Concluído" ? (
                          <CheckCircle2 className="w-4 h-4 text-green-400" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-yellow-400" />
                        )}
                        <span className="text-muted-foreground">{n.status}</span>
                      </div>
                    </div>
                    <p className="text-sm mb-2">{n.desc}</p>
                    <p className="text-xs text-muted-foreground">{n.data}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold uppercase text-primary border-l-4 border-primary pl-3">Procedimento de Notificação</h2>
            <div className="space-y-2">
              {[
                { step: "01", title: "Segurança imediata", desc: "Priorize a segurança da tripulação e aeronave. Acione serviços de emergência se necessário." },
                { step: "02", title: "Comunicação imediata", desc: "Informe ao SIPAA / Subcomandante do batalhão. Em caso de acidente, notifique o CENIPA via DECEA." },
                { step: "03", title: "Preservação do local", desc: "Não mova a aeronave ou destroços sem autorização da autoridade investigadora." },
                { step: "04", title: "Coleta de dados", desc: "Registre dados da tripulação, condições meteorológicas, hora, coordenadas e descrição do evento." },
                { step: "05", title: "Preenchimento do formulário", desc: "Acesse o portal e preencha o Relatório de Ocorrência Aeronáutica (ROA) dentro do prazo." },
              ].map((s) => (
                <div key={s.step} className="flex gap-4 bg-card border border-border rounded-lg p-4" data-testid={`step-${s.step}`}>
                  <span className="font-mono font-bold text-2xl text-primary/50 shrink-0 w-8">{s.step}</span>
                  <div>
                    <p className="font-bold uppercase text-sm">{s.title}</p>
                    <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <Card className="border-primary/50 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-lg uppercase text-primary">Acessar Portal</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase" data-testid="btn-nova-notificacao">
                <BellRing className="w-4 h-4" /> Nova Notificação
              </Button>
              <Button variant="outline" className="w-full gap-2" data-testid="btn-portal-cenipa">
                <ExternalLink className="w-4 h-4" /> Portal CENIPA
              </Button>
              <Button variant="outline" className="w-full gap-2" data-testid="btn-portal-sipaer">
                <ExternalLink className="w-4 h-4" /> Sistema SIPAER
              </Button>
            </CardContent>
          </Card>

          <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
            <div className="flex gap-2 mb-2">
              <Info className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <p className="text-xs font-bold text-accent uppercase tracking-wide">Caráter Preventivo</p>
            </div>
            <p className="text-xs text-foreground/80">As notificações têm caráter exclusivamente preventivo. A omissão de ocorrências prejudica todo o sistema de segurança de voo.</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-wider text-muted-foreground">Contatos de Emergência</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold">SIPAA 2º BAvEx</p>
                <p className="font-mono">(12) 3900-XXXX</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold">CENIPA</p>
                <p className="font-mono">(61) 3966-XXXX</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold">DECEA Centro</p>
                <p className="font-mono">(21) 2101-XXXX</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}

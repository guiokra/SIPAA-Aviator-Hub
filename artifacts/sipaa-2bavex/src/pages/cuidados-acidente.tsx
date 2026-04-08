import { motion } from "framer-motion";
import { Ambulance, PhoneCall, ShieldAlert, Radio, Camera, FileText, AlertTriangle, CheckSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const steps = [
  {
    num: "01",
    icon: ShieldAlert,
    title: "Sua Segurança Primeiro",
    color: "text-red-400",
    borderColor: "border-red-400/40",
    bgColor: "bg-red-400/5",
    items: [
      "Avalie riscos imediatos (incêndio, estrutura instável, tráfego, terreno).",
      "NÃO entre na aeronave acidentada sem avaliar riscos de colapso e incêndio.",
      "Mantenha distância mínima de segurança de 30 metros (50m se houver chamas).",
      "Certifique-se de que o sistema elétrico está desligado antes de aproximar.",
    ],
  },
  {
    num: "02",
    icon: PhoneCall,
    title: "Comunicação Imediata",
    color: "text-orange-400",
    borderColor: "border-orange-400/40",
    bgColor: "bg-orange-400/5",
    items: [
      "Acione o SAMU (192) e Corpo de Bombeiros (193) imediatamente.",
      "Notifique o CMD do Batalhão e o SIPAA.",
      "Informe: coordenadas, número de vítimas, tipo de aeronave (EC725/Fennec).",
      "Acione frequência de emergência: 121.500 MHz (Guarda Internacional).",
    ],
  },
  {
    num: "03",
    icon: Ambulance,
    title: "Atendimento às Vítimas",
    color: "text-yellow-400",
    borderColor: "border-yellow-400/40",
    bgColor: "bg-yellow-400/5",
    items: [
      "NÃO mova as vítimas a menos que haja risco imediato de vida.",
      "Controle hemorragias severas com pressão direta.",
      "Mantenha as vias aéreas desobstruídas. Posição lateral de segurança se inconsciente.",
      "Não remova capacetes sem treino e risco imediato de asfixia.",
    ],
  },
  {
    num: "04",
    icon: Camera,
    title: "Preservação do Local",
    color: "text-blue-400",
    borderColor: "border-blue-400/40",
    bgColor: "bg-blue-400/5",
    items: [
      "NÃO mova destroços, aeronave ou qualquer peça antes da perícia.",
      "Isole o local com perímetro de segurança. Afaste curiosos.",
      "Fotografe e registre tudo em vídeo se possível, sem alterar o cenário.",
      "Preserve a caixa preta (FDR/CVR) se acessível — NÃO a abra.",
    ],
  },
  {
    num: "05",
    icon: Radio,
    title: "Coleta de Informações",
    color: "text-green-400",
    borderColor: "border-green-400/40",
    bgColor: "bg-green-400/5",
    items: [
      "Registre hora e coordenadas do acidente.",
      "Identifique e retenha testemunhas presentes no local.",
      "Colete dados: condições meteorológicas, fase do voo, histórico da tripulação.",
      "Não forneça declarações à imprensa sem autorização do Comando.",
    ],
  },
  {
    num: "06",
    icon: FileText,
    title: "Documentação",
    color: "text-purple-400",
    borderColor: "border-purple-400/40",
    bgColor: "bg-purple-400/5",
    items: [
      "Preencha o Relatório de Ocorrência Aeronáutica (ROA) no prazo de 24h.",
      "Encaminhe cópias dos documentos de voo ao SIPAA.",
      "Preserve logs digitais dos sistemas de a bordo.",
      "Aguarde orientações da Comissão de Investigação antes de qualquer declaração.",
    ],
  },
];

export default function CuidadosAcidente() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container mx-auto p-4 md:p-8 max-w-5xl">
      <header className="mb-8 border-b border-border pb-4">
        <h1 className="text-3xl font-bold uppercase tracking-wider text-foreground flex items-center gap-3">
          <Ambulance className="text-primary w-8 h-8" /> Cuidados no Local de Acidente
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">Procedimentos de primeira resposta em acidentes aeronáuticos</p>
      </header>

      <div className="mb-6 bg-destructive/10 border border-destructive/30 rounded-lg p-5 flex gap-4">
        <AlertTriangle className="w-8 h-8 text-destructive shrink-0 mt-1" />
        <div>
          <p className="font-bold text-destructive uppercase tracking-wider mb-1">Emergência Médica</p>
          <p className="text-foreground/90 font-medium">Em caso de vítima em estado grave: ligue <strong className="text-destructive font-mono text-lg">192</strong> (SAMU) e <strong className="text-destructive font-mono text-lg">193</strong> (Bombeiros) imediatamente.</p>
          <p className="text-sm text-muted-foreground mt-1">Frequência de emergência aeronáutica: 121.500 MHz</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <div className={`border rounded-lg p-5 h-full ${step.borderColor} ${step.bgColor}`} data-testid={`step-acidente-${step.num}`}>
              <div className="flex items-center gap-3 mb-4">
                <span className={`font-mono font-black text-3xl ${step.color} opacity-50`}>{step.num}</span>
                <div className="flex items-center gap-2">
                  <step.icon className={`w-5 h-5 ${step.color}`} />
                  <h2 className="font-bold uppercase tracking-wide text-sm">{step.title}</h2>
                </div>
              </div>
              <ul className="space-y-2">
                {step.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-foreground/85">
                    <CheckSquare className={`w-4 h-4 ${step.color} shrink-0 mt-0.5`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm uppercase tracking-wider text-muted-foreground">Contatos de Emergência</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "SAMU", num: "192", color: "text-red-400" },
              { label: "Bombeiros", num: "193", color: "text-orange-400" },
              { label: "Polícia Militar", num: "190", color: "text-blue-400" },
              { label: "SIPAA 2º BAvEx", num: "(12) 3900-XXXX", color: "text-primary" },
              { label: "CINDACTA II", num: "(11) 5034-XXXX", color: "text-primary" },
            ].map(({ label, num, color }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{label}</span>
                <span className={`font-mono font-bold text-lg ${color}`} data-testid={`contact-${label.toLowerCase().replace(/\s+/g,'-')}`}>{num}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm uppercase tracking-wider text-muted-foreground">O que NÃO fazer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              "NÃO mova a aeronave ou destroços antes da perícia.",
              "NÃO dê declarações à imprensa sem autorização.",
              "NÃO acione o sistema de extinção antes de verificar risco real.",
              "NÃO remova a caixa preta ou qualquer documento de bordo.",
              "NÃO permita curiosos na área de segurança.",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2 text-sm">
                <span className="text-destructive font-bold shrink-0 mt-0.5">×</span>
                <span className="text-foreground/85">{item}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}

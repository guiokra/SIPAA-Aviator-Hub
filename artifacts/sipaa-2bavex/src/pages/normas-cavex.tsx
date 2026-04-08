import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, ChevronDown, ChevronRight, Download, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

type Section = {
  id: string;
  num: string;
  title: string;
  content?: string;
  subsections?: Array<{ id: string; num: string; title: string; content: string }>;
};

const normas: Section[] = [
  {
    id: "cap1",
    num: "Capítulo 1",
    title: "Disposições Gerais",
    subsections: [
      { id: "1-1", num: "1.1", title: "Finalidade", content: "O presente regulamento tem por finalidade estabelecer as normas operacionais que regem as atividades de aviação do Comando de Aviação do Exército (CAvEx), visando à padronização dos procedimentos e à segurança das operações aéreas." },
      { id: "1-2", num: "1.2", title: "Âmbito de Aplicação", content: "Estas normas aplicam-se a todos os militares que operam ou participam de operações aéreas sob a égide do CAvEx, independentemente de posto, graduação ou função." },
      { id: "1-3", num: "1.3", title: "Atualização e Revisão", content: "Este regulamento será revisado anualmente ou sempre que alterações normativas, operacionais ou tecnológicas tornarem necessária sua atualização, mediante publicação de emenda ou nova edição." },
    ],
  },
  {
    id: "cap2",
    num: "Capítulo 2",
    title: "Qualificação e Habilitação de Pilotos",
    subsections: [
      { id: "2-1", num: "2.1", title: "Requisitos Mínimos", content: "Todo piloto do CAvEx deverá manter habilitação válida emitida pelo DECEA, ser certificado pelo curso de formação de pilotos militares e manter recência operacional conforme as horas de voo mínimas estabelecidas neste regulamento." },
      { id: "2-2", num: "2.2", title: "Recência Operacional", content: "Considera-se em recência o piloto que houver realizado no mínimo 4 (quatro) horas de voo nos últimos 30 (trinta) dias, incluindo pelo menos 3 (três) decolagens e pouso completos em aeronave da mesma categoria." },
      { id: "2-3", num: "2.3", title: "Voos Noturnos e NVG", content: "Para operações noturnas com emprego de dispositivos de visão noturna (NVG), o piloto deverá ter concluído o curso específico e manter recência NVG de 2 horas a cada 60 dias." },
    ],
  },
  {
    id: "cap3",
    num: "Capítulo 3",
    title: "Planejamento e Execução de Missões",
    subsections: [
      { id: "3-1", num: "3.1", title: "Briefing Pré-Voo", content: "Todo voo operacional deverá ser precedido de briefing completo incluindo: situação meteorológica, NOTAMs relevantes, análise do FGR aprovado, fuga e alternativa, dotação de combustível, performance e limitações da aeronave." },
      { id: "3-2", num: "3.2", title: "Combustível e Alternativas", content: "O plano de voo deverá prever combustível para completar a missão, atingir o aeródromo alternativo e ainda possuir reserva mínima de 20 minutos de voo a velocidade de maior autonomia." },
      { id: "3-3", num: "3.3", title: "Gestão de Ameaças e Erros (TEM)", content: "Todas as tripulações devem aplicar os princípios da Gestão de Ameaças e Erros (TEM), identificando ameaças previsíveis, monitorando erros cometidos e evitando a progressão para estados indesejados." },
    ],
  },
  {
    id: "cap4",
    num: "Capítulo 4",
    title: "Procedimentos de Emergência",
    subsections: [
      { id: "4-1", num: "4.1", title: "Hierarquia de Prioridades", content: "Em caso de emergência, a tripulação deve obedecer à seguinte prioridade: (1) Manter o controle da aeronave; (2) Executar os procedimentos de memória aplicáveis; (3) Comunicar a emergência ao ATC e ao CMD." },
      { id: "4-2", num: "4.2", title: "Pouso de Precaução", content: "O comandante da aeronave tem autoridade para efetuar pouso em qualquer local que julgue seguro para a tripulação, sempre que considerar que o prosseguimento do voo apresenta risco inaceitável." },
      { id: "4-3", num: "4.3", title: "Notificação Pós-Emergência", content: "Qualquer emergência, mesmo que resolvida sem incidentes, deve ser reportada ao SIPAA e à Seção de Operações (S3) via formulário próprio no prazo de 24 horas." },
    ],
  },
  {
    id: "cap5",
    num: "Capítulo 5",
    title: "Segurança de Voo e Prevenção de Acidentes",
    subsections: [
      { id: "5-1", num: "5.1", title: "Responsabilidades", content: "A segurança de voo é responsabilidade de todos os militares, desde o soldado de manutenção até o comandante do batalhão. Qualquer situação de risco deve ser reportada imediatamente, sem temor de represálias." },
      { id: "5-2", num: "5.2", title: "Cultura de Segurança", content: "O CAvEx adota modelo de segurança baseado em cultura justa, onde o foco está na prevenção e no aprendizado, não na punição. A omissão de ocorrências é considerada falta grave." },
      { id: "5-3", num: "5.3", title: "RELPREV e ROA", content: "O uso do RELPREV é incentivado e pode ser feito de forma anônima. O ROA é obrigatório para qualquer ocorrência aeronáutica. Ambos são instrumentos de melhoria contínua do sistema de segurança." },
    ],
  },
];

function SectionItem({ section }: { section: Section }) {
  const [open, setOpen] = useState(false);
  const [openSubs, setOpenSubs] = useState<Record<string, boolean>>({});

  return (
    <div className="border border-border rounded-lg overflow-hidden" data-testid={`section-${section.id}`}>
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between p-4 bg-card hover:bg-secondary/50 transition-colors text-left"
        data-testid={`btn-section-${section.id}`}
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-muted-foreground w-24 shrink-0">{section.num}</span>
          <span className="font-bold uppercase tracking-wide">{section.title}</span>
        </div>
        {open ? <ChevronDown className="w-4 h-4 text-primary shrink-0" /> : <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />}
      </button>
      {open && section.subsections && (
        <div className="border-t border-border divide-y divide-border/40">
          {section.subsections.map((sub) => (
            <div key={sub.id}>
              <button
                onClick={() => setOpenSubs(s => ({ ...s, [sub.id]: !s[sub.id] }))}
                className="w-full flex items-center justify-between px-6 py-3 hover:bg-secondary/30 transition-colors text-left"
                data-testid={`btn-subsection-${sub.id}`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-primary w-8 shrink-0">{sub.num}</span>
                  <span className="text-sm font-semibold">{sub.title}</span>
                </div>
                {openSubs[sub.id] ? <ChevronDown className="w-3 h-3 text-primary shrink-0" /> : <ChevronRight className="w-3 h-3 text-muted-foreground shrink-0" />}
              </button>
              {openSubs[sub.id] && (
                <div className="px-6 pb-4 pt-2 bg-background/50">
                  <p className="text-sm text-foreground/85 leading-relaxed">{sub.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function NormasCavex() {
  const [search, setSearch] = useState("");

  const filtered = normas.filter(s =>
    s.title.toLowerCase().includes(search.toLowerCase()) ||
    s.subsections?.some(ss => ss.title.toLowerCase().includes(search.toLowerCase()) || ss.content.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container mx-auto p-4 md:p-8 max-w-5xl">
      <header className="mb-8 border-b border-border pb-4">
        <h1 className="text-3xl font-bold uppercase tracking-wider text-foreground flex items-center gap-3">
          <BookOpen className="text-primary w-8 h-8" /> Normas Operacionais do CAvEx
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">Regulamento de operações de aviação do Exército — Versão 2026</p>
      </header>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Pesquisar normas..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9 bg-background"
            data-testid="input-search-normas"
          />
        </div>
        <Button variant="outline" className="gap-2 shrink-0" data-testid="btn-download-normas">
          <Download className="w-4 h-4" /> Baixar PDF Completo
        </Button>
      </div>

      <div className="flex items-center gap-3 mb-6">
        <Badge variant="outline" className="text-[10px]">CAvEx 2026</Badge>
        <Badge variant="outline" className="text-[10px]">Vigente desde 01/JAN/2026</Badge>
        <span className="text-xs text-muted-foreground">{filtered.length} de {normas.length} capítulos</span>
      </div>

      <div className="space-y-3">
        {filtered.map((section) => (
          <SectionItem key={section.id} section={section} />
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground" data-testid="no-results">
            <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>Nenhuma norma encontrada para "<strong>{search}</strong>"</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

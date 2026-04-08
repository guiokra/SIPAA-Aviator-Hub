import { useState, useCallback, useRef, memo } from "react";
import { jsPDF } from "jspdf";
import { uploadFgr } from "@/lib/fgr-storage";
import "../styles/fgr.css";

type RadioVal = "S" | "N" | "D";
type RadioWeights = { S: number; N: number; D: number };

interface Item {
  id: string;
  text: string;
  w: RadioWeights;
}

interface GravItem {
  id: string;
  text: string;
  pts: number;
  fixed?: boolean;
  autoByTipo?: string;
}

const PARTE_III: Record<string, Item[]> = {
  RH: [
    { id:"p3_rh_1", text:"Um dos pilotos realizou pelo menos um voo em menos de 30 dias.", w:{S:0,N:2,D:2} },
    { id:"p3_rh_2", text:"O 1P/PO possui MENOS de 50 HV no modelo na função de 1P.", w:{S:2,N:0,D:2} },
    { id:"p3_rh_3", text:"O PA/PB possui MENOS de 50 HV no modelo na função de 2P.", w:{S:2,N:0,D:2} },
    { id:"p3_rh_4", text:"OM/OV/MV possui MENOS de 50 HV no modelo na função de MV/OM/VL.", w:{S:2,N:0,D:2} },
    { id:"p3_rh_5", text:"MVA/MVB possui MENOS de 50 HV no modelo na função de MVA/MVB.", w:{S:2,N:0,D:2} },
    { id:"p3_rh_6", text:"A tripulação participou do CRM nos últimos 24 meses.", w:{S:0,N:2,D:2} },
    { id:"p3_rh_7", text:"Briefing da missão realizado de forma completa e detalhada.", w:{S:0,N:2,D:2} },
    { id:"p3_rh_8", text:"Houve briefing de segurança para todos os envolvidos na missão, SFC.", w:{S:0,N:3,D:3} },
  ],
  METEOROLOGIA: [
    { id:"p3_me_1", text:"O local de pouso/decolagem foi reconhecido (locais não homologados).", w:{S:0,N:2,D:2} },
    { id:"p3_me_2", text:"Existe aglomeração de pássaros na região de voo.", w:{S:2,N:0,D:2} },
    { id:"p3_me_3", text:"As informações necessárias ao voo estão disponíveis (NOTAM, Meteorologia, etc).", w:{S:0,N:2,D:2} },
    { id:"p3_me_4", text:"As publicações técnicas necessárias ao voo estão atualizadas e disponíveis.", w:{S:0,N:1,D:1} },
    { id:"p3_me_5", text:"Existe previsão de tempo significativo em rota (CB, frente fria, instabilidade, etc).", w:{S:3,N:0,D:3} },
    { id:"p3_me_6", text:"Infraestrutura necessária ao voo em condições de prestar apoio (pessoal + Eqp de Mnt, pessoal e material AIS, equipe e material de apoio ao solo).", w:{S:0,N:1,D:1} },
  ],
  MATERIAL: [
    { id:"p3_ma_1", text:"A aeronave se encontra com MENOS de 10 HV após inspeção A/TC.", w:{S:3,N:0,D:3} },
    { id:"p3_ma_2", text:"A aeronave RFD executar o voo pairado fora do efeito solo no local de pouso.", w:{S:0,N:3,D:3} },
    { id:"p3_ma_3", text:"A aeronave já foi pré-voada.", w:{S:0,N:1,D:1} },
  ],
  MISSAO: [
    { id:"p3_mi_1", text:"Adequado tempo para planejamento e preparação.", w:{S:0,N:2,D:2} },
    { id:"p3_mi_2", text:"Voo com duração superior a 3 (três) HV contínuas* (Obs 1).", w:{S:1,N:0,D:1} },
    { id:"p3_mi_3", text:"Operações com duração superior a 5 dias.", w:{S:1,N:0,D:1} },
    { id:"p3_mi_4", text:"Mais de 05 repetições da mesma manobra.", w:{S:2,N:0,D:2} },
    { id:"p3_mi_5", text:"Voo com autoridade de bordo.", w:{S:3,N:0,D:3} },
    { id:"p3_mi_6", text:"Há tempo suficiente para o cumprimento da missão, mesmo havendo imprevistos.", w:{S:0,N:2,D:2} },
    { id:"p3_mi_7", text:"O MV estará embarcado no voo.", w:{S:0,N:2,D:2} },
  ],
  ORG: [
    { id:"p3_or_1", text:"Existem pressões externas para execução dessa missão.", w:{S:3,N:0,D:3} },
    { id:"p3_or_2", text:"A tripulação participou da padronização de manobras e procedimentos da U.A.", w:{S:0,N:2,D:2} },
    { id:"p3_or_3", text:"A tripulação participa regularmente das reuniões de Seg Voo da OM.", w:{S:0,N:1,D:1} },
    { id:"p3_or_4", text:"A tripulação e/ou Fração de Helicópteros é toda da mesma U.A.", w:{S:0,N:2,D:2} },
  ],
};

const PARTE_IV: Record<string, Item[]> = {
  INSTRUCAO: [
    { id:"p4_in_1", text:"Haverá hot-seat.", w:{S:1,N:0,D:1} },
    { id:"p4_in_2", text:"O voo será realizado com piloto aluno e/ou com piloto em formação IFR ou OVN.", w:{S:2,N:0,D:2} },
    { id:"p4_in_3", text:"É voo de emergência, IFR ou OVN.", w:{S:2,N:0,D:2} },
    { id:"p4_in_4", text:"É o primeiro voo de Habilitação Técnica de algum tripulante no modelo de aeronave.", w:{S:2,N:0,D:2} },
  ],
  IFR: [
    { id:"p4_if_1", text:"O voo será ACIMA de 10.000 ft (hipóxia).", w:{S:1,N:0,D:1} },
    { id:"p4_if_2", text:"O nivelamento manter-se-á acima dos obstáculos previstos na rota.", w:{S:0,N:3,D:3} },
    { id:"p4_if_3", text:"O Briefing meteorológico foi realizado por especialista.", w:{S:0,N:1,D:1} },
    { id:"p4_if_4", text:"Um dos pilotos realizou voo IFR em um período inferior a 30 dias.", w:{S:0,N:2,D:2} },
    { id:"p4_if_5", text:"ADEP foi realizada a partir de um aeródromo homologado EPC.", w:{S:0,N:2,D:2} },
  ],
  OVN: [
    { id:"p4_ov_1", text:"Será realizado voo na noite de nível 4 ou 5.", w:{S:2,N:0,D:2} },
    { id:"p4_ov_2", text:"Será realizado voo em área urbana.", w:{S:2,N:0,D:2} },
    { id:"p4_ov_3", text:"Foi realizado reconhecimento fora das áreas de instrução da Av Ex.", w:{S:0,N:3,D:3} },
    { id:"p4_ov_4", text:"Dispositivo de iluminação individual compatível com o voo OVN.", w:{S:0,N:1,D:1} },
    { id:"p4_ov_5", text:"Presença de neblina e/ou precipitação.", w:{S:2,N:0,D:2} },
    { id:"p4_ov_6", text:"Mais de 30 dias sem voar OVN.", w:{S:2,N:0,D:2} },
  ],
  TECNICO: [
    { id:"p4_te_1", text:"É o primeiro giro e/ou voo após inspeção.", w:{S:2,N:0,D:2} },
    { id:"p4_te_2", text:"É o primeiro voo após troca de componentes vitais (CTP, Motor, Superfícies de Comando e FCU).", w:{S:3,N:0,D:3} },
    { id:"p4_te_3", text:"A aeronave está abastecida com a autonomia mínima de 40 minutos.", w:{S:0,N:2,D:2} },
    { id:"p4_te_4", text:"Foi verificada e fechada todas as OS afetas às intervenções já ocorridas na Av.", w:{S:0,N:2,D:2} },
    { id:"p4_te_5", text:"Houve quebra na sequência de realização dos serviços de manutenção.", w:{S:2,N:0,D:2} },
    { id:"p4_te_6", text:"Houve troca de equipe de manutenção ou inspetor durante a sequência do voo de produção.", w:{S:1,N:0,D:1} },
    { id:"p4_te_7", text:"Elevado número de partidas (acima 03) para sanar a mesma pane.", w:{S:1,N:0,D:1} },
    { id:"p4_te_8", text:"Foi realizado o pré-voo minucioso, com atenção nas áreas que sofreram manutenção.", w:{S:0,N:1,D:1} },
    { id:"p4_te_9", text:"O voo faz parte da missão de check de NG máximo ou batente de NG.", w:{S:2,N:0,D:2} },
    { id:"p4_te_10", text:"Pelo menos um dos pilotos realiza voos de manutenção com regularidade.", w:{S:0,N:1,D:1} },
    { id:"p4_te_11", text:"Mecânicos de manutenção com experiência na missão a ser executada.", w:{S:0,N:2,D:2} },
    { id:"p4_te_12", text:"Voo está sendo realizado em local que permita pouso seguro a qualquer momento.", w:{S:0,N:2,D:2} },
  ],
};

const GRAVIDADE: GravItem[] = [
  { id:"g0", text:"Valor Básico Inicial", pts:1, fixed:true },
  { id:"g1", text:"Voo Tático", pts:2 },
  { id:"g2", text:"Voo de Instrução", pts:2, autoByTipo:"INSTRUCAO" },
  { id:"g3", text:"Voo de Instrução simultâneo", pts:1 },
  { id:"g4", text:"Voo OVN", pts:2, autoByTipo:"OVN" },
  { id:"g5", text:"Voo de demonstração", pts:3 },
  { id:"g6", text:"Voo de formação", pts:2 },
  { id:"g7", text:"Voo Solo", pts:1 },
  { id:"g8", text:"Ambiente hostil real", pts:3 },
  { id:"g9", text:"Voo Técnico (Mnt)", pts:1 },
];

function getToday(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}

function formatStamp(): string {
  return new Date().toLocaleString("pt-BR");
}

function getPickedValue(val: RadioVal | null, w: RadioWeights): { minAdd: number; maxAdd: number } {
  if (val === "S") return { minAdd: w.S, maxAdd: w.S };
  if (val === "N") return { minAdd: w.N, maxAdd: w.N };
  if (val === "D") return { minAdd: 0, maxAdd: w.D };
  return { minAdd: 0, maxAdd: 0 };
}

function sumSection(items: Item[], radios: Record<string, RadioVal | null>): { min: number; max: number } {
  let min = 0, max = 0;
  items.forEach(it => {
    const got = getPickedValue(radios[it.id] ?? null, it.w);
    min += got.minAdd;
    max += got.maxAdd;
  });
  return { min, max };
}

function classifyRisk(r: number): { label: string; cls: string } {
  if (r <= 49)  return { label: "Baixo", cls: "low" };
  if (r <= 94)  return { label: "Médio", cls: "med" };
  if (r <= 124) return { label: "Alto", cls: "high" };
  return { label: "Muito Alto", cls: "vhigh" };
}

// ─── Text-based PDF Builder ───────────────────────────────────────────────────
interface PdfData {
  header: { missao: string; local: string; data: string; preenchidoPor: string; funcao: string; trigrama: string };
  tipoVoo: string;
  p3Radios: Record<string, RadioVal | null>;
  p4Radios: Record<string, RadioVal | null>;
  p3Total: { min: number; max: number };
  p4Active: { min: number; max: number };
  tgMin: number; tgMax: number;
  gravTotal: number; riskMin: number; riskMax: number;
  grade: { label: string };
  mitigation: string;
  effectiveGrav: Record<string, boolean>;
}

function buildFgrPdf(d: PdfData): jsPDF {
  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const W = 210;
  const M = 14;
  const CW = W - M * 2;
  let y = 0;

  function newPage() { pdf.addPage(); y = 14; }
  function check(need = 10) { if (y + need > 278) newPage(); }

  // ── Header bar
  pdf.setFillColor(17, 26, 46);
  pdf.rect(0, 0, W, 18, "F");
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(13);
  pdf.setTextColor(245, 158, 11);
  pdf.text("SIPAA 2\xBA BAvEx", M, 8);
  pdf.setFontSize(9);
  pdf.setTextColor(200, 200, 200);
  pdf.text("Painel de Gerenciamento de Risco de Voo", M, 14);
  pdf.setFontSize(8);
  pdf.text(new Date().toLocaleString("pt-BR"), W - M, 14, { align: "right" });

  y = 24;

  // ── Part I header
  function sectionHeader(title: string) {
    check(10);
    pdf.setFillColor(30, 40, 65);
    pdf.rect(M, y, CW, 7, "F");
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9);
    pdf.setTextColor(245, 158, 11);
    pdf.text(title, M + 3, y + 4.8);
    y += 9;
  }

  function labelValue(label: string, value: string, lw = 55) {
    check(7);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(8);
    pdf.setTextColor(80, 80, 80);
    pdf.text(label, M, y + 4);
    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(20, 20, 20);
    const lines = pdf.splitTextToSize(value || "—", CW - lw);
    pdf.text(lines, M + lw, y + 4);
    y += 6 * lines.length + 1;
  }

  sectionHeader("PARTE I — CABEÇALHO DA MISSÃO");
  labelValue("Missão (Lc PDV c/ou OMA) / OMO:", d.header.missao);
  labelValue("Local:", d.header.local);
  labelValue("Data:", d.header.data);
  labelValue("Preenchido por:", d.header.preenchidoPor);
  labelValue("Função:", d.header.funcao);
  labelValue("Trigramas da Tripulação:", d.header.trigrama);

  y += 3;

  // ── Section table helper
  function sectionTable(label: string, items: Item[], radios: Record<string, RadioVal | null>, totals: { min: number; max: number }) {
    check(14);
    pdf.setFillColor(240, 244, 248);
    pdf.rect(M, y, CW, 6.5, "F");
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(8);
    pdf.setTextColor(20, 40, 80);
    pdf.text(label, M + 2, y + 4.5);
    pdf.setTextColor(60, 60, 60);
    pdf.text(`Min ${totals.min}  Max ${totals.max}`, W - M - 2, y + 4.5, { align: "right" });
    y += 7;

    // Column headers
    pdf.setFontSize(7);
    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(100, 100, 100);
    const colX = { item: M, s: W - M - 30, n: W - M - 18, d: W - M - 6 };
    pdf.text("Item", colX.item + 1, y + 3.5);
    pdf.text("SIM", colX.s, y + 3.5);
    pdf.text("NÃO", colX.n, y + 3.5);
    pdf.text("DESC", colX.d - 2, y + 3.5);
    y += 5;
    pdf.setDrawColor(200, 210, 220);
    pdf.line(M, y, W - M, y);
    y += 1;

    items.forEach((it, idx) => {
      const picked = radios[it.id] ?? null;
      const textLines = pdf.splitTextToSize(it.text, CW - 38);
      const rowH = Math.max(6, textLines.length * 4 + 2);
      check(rowH);

      if (idx % 2 === 0) {
        pdf.setFillColor(252, 253, 255);
        pdf.rect(M, y, CW, rowH, "F");
      }

      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(7.5);
      pdf.setTextColor(30, 30, 30);
      pdf.text(textLines, colX.item + 1, y + 4);

      // Radio marks
      const markY = y + rowH / 2;
      (["S", "N", "D"] as RadioVal[]).forEach((v) => {
        const cx = colX[v.toLowerCase() as "s" | "n" | "d"];
        const isSelected = picked === v;
        if (isSelected) {
          pdf.setFillColor(59, 130, 246);
          pdf.circle(cx, markY, 2, "F");
          pdf.setFont("helvetica", "bold");
          pdf.setFontSize(6);
          pdf.setTextColor(255, 255, 255);
          pdf.text(String(it.w[v]), cx, markY + 0.8, { align: "center" });
        } else {
          pdf.setDrawColor(180, 190, 210);
          pdf.setFillColor(245, 247, 250);
          pdf.circle(cx, markY, 2, "FD");
          pdf.setFont("helvetica", "normal");
          pdf.setFontSize(6);
          pdf.setTextColor(160, 160, 160);
          pdf.text(String(it.w[v]), cx, markY + 0.8, { align: "center" });
        }
      });

      y += rowH;
      pdf.setDrawColor(220, 228, 238);
      pdf.line(M, y, W - M, y);
    });

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(7.5);
    pdf.setTextColor(20, 40, 80);
    pdf.text(`Somatório — Mín: ${totals.min}  |  Máx: ${totals.max}`, W - M - 2, y + 4, { align: "right" });
    y += 7;
  }

  // ── Part III
  sectionHeader("PARTE III — GESTÃO (S / N / DESC)");
  sectionTable("a. RECURSOS HUMANOS", PARTE_III.RH, d.p3Radios, sumSection(PARTE_III.RH, d.p3Radios));
  sectionTable("b. METEOROLOGIA", PARTE_III.METEOROLOGIA, d.p3Radios, sumSection(PARTE_III.METEOROLOGIA, d.p3Radios));
  sectionTable("c. MATERIAL", PARTE_III.MATERIAL, d.p3Radios, sumSection(PARTE_III.MATERIAL, d.p3Radios));
  sectionTable("d. MISSÃO", PARTE_III.MISSAO, d.p3Radios, sumSection(PARTE_III.MISSAO, d.p3Radios));
  sectionTable("e. ORGANIZAÇÃO", PARTE_III.ORG, d.p3Radios, sumSection(PARTE_III.ORG, d.p3Radios));

  check(8);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  pdf.setTextColor(20, 40, 80);
  pdf.text(`Total Parte III — Mín: ${d.p3Total.min}  |  Máx: ${d.p3Total.max}`, W - M - 2, y + 5, { align: "right" });
  y += 9;

  // ── Part IV
  const tipoLabel: Record<string, string> = {
    REGULAR: "Voo Regular",
    INSTRUCAO: "Voo de Instrução",
    IFR: "Voo IFR",
    OVN: "Voo OVN",
    TECNICO: "Voo Técnico",
  };

  sectionHeader(`PARTE IV — TIPO DE VOO: ${tipoLabel[d.tipoVoo] ?? d.tipoVoo}`);

  if (d.tipoVoo === "INSTRUCAO") {
    sectionTable("a. VOO DE INSTRUÇÃO", PARTE_IV.INSTRUCAO, d.p4Radios, sumSection(PARTE_IV.INSTRUCAO, d.p4Radios));
  } else if (d.tipoVoo === "IFR") {
    sectionTable("b. VOO IFR", PARTE_IV.IFR, d.p4Radios, sumSection(PARTE_IV.IFR, d.p4Radios));
  } else if (d.tipoVoo === "OVN") {
    sectionTable("c. VOO OVN", PARTE_IV.OVN, d.p4Radios, sumSection(PARTE_IV.OVN, d.p4Radios));
  } else if (d.tipoVoo === "TECNICO") {
    sectionTable("d. VOO TÉCNICO", PARTE_IV.TECNICO, d.p4Radios, sumSection(PARTE_IV.TECNICO, d.p4Radios));
  } else {
    check(8);
    pdf.setFont("helvetica", "italic");
    pdf.setFontSize(8);
    pdf.setTextColor(120, 120, 120);
    pdf.text("Nenhuma sub-seção adicional para Voo Regular.", M, y + 5);
    y += 9;
  }

  check(8);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  pdf.setTextColor(20, 40, 80);
  pdf.text(`Total Parte IV — Mín: ${d.p4Active.min}  |  Máx: ${d.p4Active.max}`, W - M - 2, y + 5, { align: "right" });
  pdf.text(`Total Geral (III + IV) — Mín: ${d.tgMin}  |  Máx: ${d.tgMax}`, W - M - 2, y + 11, { align: "right" });
  y += 15;

  // ── Part V
  sectionHeader("PARTE V — CÁLCULO DO RISCO");

  // Gravidade table
  check(10);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  pdf.setTextColor(40, 40, 40);
  pdf.text("1. Gravidade", M, y + 5);
  y += 7;

  GRAVIDADE.forEach(g => {
    const active = g.fixed || !!d.effectiveGrav[g.id];
    if (!active) return;
    check(6);
    pdf.setFont("helvetica", g.fixed ? "bold" : "normal");
    pdf.setFontSize(7.5);
    pdf.setTextColor(active ? 30 : 150, 30, 30);
    const gLines = pdf.splitTextToSize(`+ ${g.pts}  ${g.text}`, CW);
    pdf.text(gLines, M + 2, y + 4);
    y += 5 * gLines.length + 1;
  });

  check(7);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8.5);
  pdf.setTextColor(20, 40, 80);
  pdf.text(`Total Gravidade: ${d.gravTotal}`, M, y + 5);
  y += 8;

  // Risk calc
  check(30);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  pdf.setTextColor(40, 40, 40);
  pdf.text("2. Risco = Probabilidade × Gravidade", M, y + 5);
  y += 7;

  const rows = [
    ["Probabilidade Mínima", String(d.tgMin)],
    ["Probabilidade Máxima", String(d.tgMax)],
    ["Gravidade", String(d.gravTotal)],
    ["Risco Mínimo", String(d.riskMin)],
    ["Risco Máximo", String(d.riskMax)],
    ["Grau de Risco (pelo Risco Máx)", d.grade.label],
  ];

  rows.forEach(([label, val], i) => {
    check(7);
    const isLast = i === rows.length - 1;
    if (isLast) {
      pdf.setFillColor(30, 40, 65);
      pdf.rect(M, y, CW, 7, "F");
      pdf.setTextColor(245, 158, 11);
    } else {
      pdf.setFillColor(i % 2 === 0 ? 248 : 240, i % 2 === 0 ? 250 : 244, i % 2 === 0 ? 255 : 248);
      pdf.rect(M, y, CW, 7, "F");
      pdf.setTextColor(30, 30, 30);
    }
    pdf.setFont("helvetica", isLast ? "bold" : "normal");
    pdf.setFontSize(8);
    pdf.text(label, M + 3, y + 4.8);
    pdf.setFont("helvetica", "bold");
    pdf.text(val, W - M - 3, y + 4.8, { align: "right" });
    y += 7;
  });

  y += 5;

  // Faixa de risco table
  check(10);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  pdf.setTextColor(40, 40, 40);
  pdf.text("3. Faixa de Risco", M, y + 5);
  y += 8;

  const riskBands = [
    ["0–44 / 0–49", "Baixo", "Monitorar durante a missão", "Cmt Missão / PO/PI"],
    ["45–89 / 50–94", "Médio", "Ajustar para a próxima missão", "Cmt SU"],
    ["90–119 / 95–124", "Alto", "Ajustar antes da missão (*)", "Cmt U.Ae"],
    ["> 120 / > 125", "Muito Alto", "Adiar e replanejar (*)", "Cmt U.Ae"],
  ];

  const bCol = [M, M + 32, M + 52, M + 110];
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(6.5);
  pdf.setTextColor(80, 80, 80);
  ["Faixa III / III+IV", "Grau", "Possibilidade", "Decisão"].forEach((h, i) => {
    pdf.text(h, bCol[i] + 1, y + 4);
  });
  y += 5;
  pdf.setDrawColor(200, 210, 220);
  pdf.line(M, y, W - M, y);
  y += 1;

  riskBands.forEach((band, i) => {
    check(8);
    pdf.setFillColor(i % 2 === 0 ? 252 : 245, i % 2 === 0 ? 253 : 247, 255);
    pdf.rect(M, y, CW, 7, "F");
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(6.5);
    pdf.setTextColor(30, 30, 30);
    band.forEach((cell, ci) => {
      pdf.text(pdf.splitTextToSize(cell, (bCol[ci + 1] ?? W - M) - bCol[ci] - 2), bCol[ci] + 1, y + 4.5);
    });
    y += 7;
  });

  y += 5;

  // Mitigation
  if (d.mitigation.trim()) {
    sectionHeader("4. AÇÕES DE MITIGAÇÃO");
    check(10);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8);
    pdf.setTextColor(30, 30, 30);
    const mitLines = pdf.splitTextToSize(d.mitigation, CW - 4);
    check(mitLines.length * 5 + 4);
    pdf.text(mitLines, M + 2, y + 5);
    y += mitLines.length * 5 + 8;
  }

  // Footer on each page
  const totalPages = pdf.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    pdf.setPage(p);
    pdf.setFillColor(17, 26, 46);
    pdf.rect(0, 287, W, 10, "F");
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7);
    pdf.setTextColor(150, 160, 180);
    pdf.text("SIPAA 2\xBA BAvEx — Painel de Gerenciamento de Risco de Voo — CONFIDENCIAL", M, 293);
    pdf.text(`Pág. ${p} / ${totalPages}`, W - M, 293, { align: "right" });
  }

  return pdf;
}
// ─────────────────────────────────────────────────────────────────────────────

interface RadioRowProps {
  item: Item;
  section: string;
  current: RadioVal | null;
  onPointerDown: (itemId: string, val: RadioVal) => void;
  onChange: (itemId: string, val: RadioVal) => void;
}

const RadioRow = memo(function RadioRow({ item, section, current, onPointerDown, onChange }: RadioRowProps) {
  const answered = current !== null;
  return (
    <tr className={`fgr-question-row${answered ? " is-answered" : ""}`}>
      <td className="fgr-w-item">{item.text}</td>
      {(["S","N","D"] as RadioVal[]).map(v => (
        <td key={v} className={`fgr-optcell fgr-w-${v.toLowerCase()}`}>
          <label className={`fgr-r fgr-tag${v}`}>
            <input
              type="radio"
              name={`${section}_${item.id}`}
              value={v}
              checked={current === v}
              className="fgr-radio-input"
              onPointerDown={() => onPointerDown(item.id, v)}
              onChange={() => onChange(item.id, v)}
            />
            <span className="fgr-val">{item.w[v]}</span>
          </label>
        </td>
      ))}
    </tr>
  );
});

interface SectionTableProps {
  items: Item[];
  section: string;
  radios: Record<string, RadioVal | null>;
  totals: { min: number; max: number };
  label: string;
  onPointerDown: (itemId: string, val: RadioVal) => void;
  onChange: (itemId: string, val: RadioVal) => void;
}

const SectionTable = memo(function SectionTable({ items, section, radios, totals, label, onPointerDown, onChange }: SectionTableProps) {
  return (
    <div className="fgr-box">
      <div className="fgr-box-h">
        <b>{label}</b>
        <span>Mín <b>{totals.min}</b> | Máx <b>{totals.max}</b></span>
      </div>
      <table>
        <thead>
          <tr>
            <th className="fgr-w-item">Item</th>
            <th className="fgr-w-s">SIM</th>
            <th className="fgr-w-n">NÃO</th>
            <th className="fgr-w-d">DESC</th>
          </tr>
        </thead>
        <tbody>
          {items.map(it => (
            <RadioRow
              key={it.id}
              item={it}
              section={section}
              current={radios[it.id] ?? null}
              onPointerDown={onPointerDown}
              onChange={onChange}
            />
          ))}
        </tbody>
      </table>
      <div className="fgr-section-total">
        <div>Somatório: Mín <b>{totals.min}</b> | Máx <b>{totals.max}</b></div>
      </div>
    </div>
  );
});

type TipoVoo = "REGULAR" | "INSTRUCAO" | "IFR" | "OVN" | "TECNICO";

interface Header {
  missao: string; local: string; data: string;
  preenchidoPor: string; funcao: string; trigrama: string;
}

export default function Fgr() {
  const [header, setHeader] = useState<Header>({ missao:"", local:"", data:getToday(), preenchidoPor:"", funcao:"", trigrama:"" });
  const [tipoVoo, setTipoVoo] = useState<TipoVoo>("REGULAR");
  const [p3Radios, setP3Radios] = useState<Record<string, RadioVal | null>>({});
  const [p4Radios, setP4Radios] = useState<Record<string, RadioVal | null>>({});
  const [gravidade, setGravidade] = useState<Record<string, boolean>>({});
  const [mitigation, setMitigation] = useState("");
  const [stamp, setStamp] = useState(formatStamp);
  const [sending, setSending] = useState(false);
  const [sendMsg, setSendMsg] = useState<{ok: boolean; text: string} | null>(null);
  const wasCheckedRef = useRef<Record<string, boolean>>({});
  const updateStamp = useCallback(() => setStamp(formatStamp()), []);

  const p3 = {
    rh: sumSection(PARTE_III.RH, p3Radios),
    me: sumSection(PARTE_III.METEOROLOGIA, p3Radios),
    ma: sumSection(PARTE_III.MATERIAL, p3Radios),
    mi: sumSection(PARTE_III.MISSAO, p3Radios),
    or: sumSection(PARTE_III.ORG, p3Radios),
  };
  const p3Total = {
    min: p3.rh.min + p3.me.min + p3.ma.min + p3.mi.min + p3.or.min,
    max: p3.rh.max + p3.me.max + p3.ma.max + p3.mi.max + p3.or.max,
  };
  const p4 = {
    in: sumSection(PARTE_IV.INSTRUCAO, p4Radios),
    if: sumSection(PARTE_IV.IFR, p4Radios),
    ov: sumSection(PARTE_IV.OVN, p4Radios),
    te: sumSection(PARTE_IV.TECNICO, p4Radios),
  };
  const p4Active = tipoVoo === "INSTRUCAO" ? p4.in : tipoVoo === "IFR" ? p4.if : tipoVoo === "OVN" ? p4.ov : tipoVoo === "TECNICO" ? p4.te : { min: 0, max: 0 };
  const tgMin = p3Total.min + p4Active.min;
  const tgMax = p3Total.max + p4Active.max;

  const effectiveGrav = { ...gravidade };
  GRAVIDADE.forEach(g => { if (!g.fixed && g.autoByTipo) effectiveGrav[g.id] = tipoVoo === g.autoByTipo; });
  let gravTotal = 1;
  GRAVIDADE.forEach(g => { if (!g.fixed && effectiveGrav[g.id]) gravTotal += g.pts; });
  const riskMin = tgMin * gravTotal;
  const riskMax = tgMax * gravTotal;
  const grade = classifyRisk(riskMax);

  const handleP3PointerDown = useCallback((itemId: string, val: RadioVal) => {
    wasCheckedRef.current[`p3_${itemId}`] = (p3Radios[itemId] === val);
  }, [p3Radios]);

  const handleP3Change = useCallback((itemId: string, val: RadioVal) => {
    const key = `p3_${itemId}`;
    setP3Radios(prev => ({ ...prev, [itemId]: wasCheckedRef.current[key] ? null : val }));
    wasCheckedRef.current[key] = false;
    setStamp(formatStamp());
  }, []);

  const handleP4PointerDown = useCallback((itemId: string, val: RadioVal) => {
    wasCheckedRef.current[`p4_${itemId}`] = (p4Radios[itemId] === val);
  }, [p4Radios]);

  const handleP4Change = useCallback((itemId: string, val: RadioVal) => {
    const key = `p4_${itemId}`;
    setP4Radios(prev => ({ ...prev, [itemId]: wasCheckedRef.current[key] ? null : val }));
    wasCheckedRef.current[key] = false;
    setStamp(formatStamp());
  }, []);

  function handleReset() {
    setP3Radios({});
    setP4Radios({});
    setTipoVoo("REGULAR");
    setGravidade({});
    setHeader({ missao:"", local:"", data:getToday(), preenchidoPor:"", funcao:"", trigrama:"" });
    setMitigation("");
    setStamp(formatStamp());
    setSendMsg(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSendFgr() {
    setSending(true);
    setSendMsg(null);
    try {
      const pdf = buildFgrPdf({
        header, tipoVoo, p3Radios, p4Radios,
        p3Total, p4Active, tgMin, tgMax,
        gravTotal, riskMin, riskMax, grade,
        mitigation, effectiveGrav,
      });
      const pdfBase64 = pdf.output("datauristring").split(",")[1];
      const safeMissao = (header.missao || "SEM_MISSAO")
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-zA-Z0-9 _-]/g, "").trim()
        .replace(/\s+/g, "_").toUpperCase().slice(0, 40);
      const filename = `${header.data || getToday()}_${safeMissao}.pdf`;
      await uploadFgr({ filename, missao: header.missao, data: header.data || getToday(), pdfBase64 });
      setSendMsg({ ok: true, text: `FGR enviado com sucesso: ${filename}` });
      window.open(`/api/fgr/files/${encodeURIComponent(filename)}`, "_blank", "noopener,noreferrer");
    } catch (err) {
      console.error(err);
      setSendMsg({ ok: false, text: "Erro ao enviar FGR. Verifique a conexão com o servidor." });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fgr-wrapper">
      <div className="fgr-sheet">
        <div className="fgr-topbar">
          <div>
            <h1>Painel de Gerenciamento de Risco de Voo</h1>
            <p className="fgr-sub">Layout profissional mantendo as funções do arquivo original: cabeçalho da missão, Partes III e IV com pontuação automática, cálculo de gravidade, risco mínimo/máximo e área de mitigação.</p>
          </div>
          <div className="fgr-pill"><span>Atualizado:</span><b>{stamp}</b></div>
        </div>

        <div className="fgr-hdr-grid">
          <div className="fgr-hdr-title"><div className="fgr-k">PARTE I</div></div>
          <table className="fgr-hdr-table">
            <tbody>
              <tr><td style={{width:"34%"}}><div className="fgr-hdr-lab">Missão (Lc PDV c/ou OMA) / OMO:</div></td><td style={{width:"66%"}}><input className="fgr-hdr-inp" value={header.missao} onChange={e => { setHeader(h=>({...h,missao:e.target.value})); updateStamp(); }} placeholder="Digite a missão..." /></td></tr>
              <tr><td><div className="fgr-hdr-lab">Local:</div></td><td><input className="fgr-hdr-inp" value={header.local} onChange={e => { setHeader(h=>({...h,local:e.target.value})); updateStamp(); }} placeholder="Digite o local..." /></td></tr>
              <tr><td><div className="fgr-hdr-lab">Data:</div></td><td><input type="date" className="fgr-hdr-inp" value={header.data} onChange={e => { setHeader(h=>({...h,data:e.target.value})); updateStamp(); }} /></td></tr>
              <tr><td><div className="fgr-hdr-lab">Preenchido por:</div></td><td><input className="fgr-hdr-inp" value={header.preenchidoPor} onChange={e => { setHeader(h=>({...h,preenchidoPor:e.target.value})); updateStamp(); }} placeholder="Nome..." /></td></tr>
              <tr><td><div className="fgr-hdr-lab">Função:</div></td><td><div className="fgr-fn-wrap" role="radiogroup" aria-label="Função">{"PI,PO,PB".split(",").map(fn => <label key={fn}><input type="radio" name="hdrFuncao" value={fn} checked={header.funcao===fn} onChange={() => { setHeader(h=>({...h,funcao:fn})); updateStamp(); }} />{fn}</label>)}</div></td></tr>
              <tr><td><div className="fgr-hdr-lab">Trigramas da Tripulação (ANV Líder):</div></td><td><input className="fgr-hdr-inp" value={header.trigrama} onChange={e => { setHeader(h=>({...h,trigrama:e.target.value})); updateStamp(); }} placeholder="Ex.: ABC/DEF/GHI/JKL" /></td></tr>
            </tbody>
          </table>
        </div>

        <div className="fgr-layout">
          <div className="fgr-box">
            <div className="fgr-box-h"><b>PARTE III — Gestão (S / N / DESC)</b><span>Total Parte III: Mín <b>{p3Total.min}</b> | Máx <b>{p3Total.max}</b></span></div>
            <div className="fgr-inner-pad">
              <SectionTable items={PARTE_III.RH} section="p3" radios={p3Radios} totals={p3.rh} label="a. RECURSOS HUMANOS" onPointerDown={handleP3PointerDown} onChange={handleP3Change} />
              <SectionTable items={PARTE_III.METEOROLOGIA} section="p3" radios={p3Radios} totals={p3.me} label="b. METEOROLOGIA" onPointerDown={handleP3PointerDown} onChange={handleP3Change} />
              <SectionTable items={PARTE_III.MATERIAL} section="p3" radios={p3Radios} totals={p3.ma} label="c. MATERIAL" onPointerDown={handleP3PointerDown} onChange={handleP3Change} />
              <SectionTable items={PARTE_III.MISSAO} section="p3" radios={p3Radios} totals={p3.mi} label="d. MISSÃO" onPointerDown={handleP3PointerDown} onChange={handleP3Change} />
              <SectionTable items={PARTE_III.ORG} section="p3" radios={p3Radios} totals={p3.or} label="e. ORGANIZAÇÃO" onPointerDown={handleP3PointerDown} onChange={handleP3Change} />
            </div>
          </div>

          <div className="fgr-box">
            <div className="fgr-box-h"><b>PARTE IV — Tipo de voo</b><span>Total Parte IV: Mín <b>{p4Active.min}</b> | Máx <b>{p4Active.max}</b></span></div>
            <div className="fgr-controls"><div className="fgr-left"><div className="fgr-tipo-box"><b>Tipo de voo</b><select value={tipoVoo} onChange={e => { setTipoVoo(e.target.value as TipoVoo); updateStamp(); }} aria-label="Tipo de voo"><option value="REGULAR">Voo Regular</option><option value="INSTRUCAO">Voo de Instrução</option><option value="IFR">Voo IFR</option><option value="OVN">Voo OVN</option><option value="TECNICO">Voo Técnico (Manutenção/Produção/Recebimento/Ensaio)</option></select></div><div className="fgr-total-box">Total Geral (III + IV): Mín <b>{tgMin}</b> | Máx <b>{tgMax}</b></div></div></div>
            <div className="fgr-inner-pad">
              {tipoVoo === "INSTRUCAO" && <SectionTable items={PARTE_IV.INSTRUCAO} section="p4" radios={p4Radios} totals={p4.in} label="a. VOO DE INSTRUÇÃO" onPointerDown={handleP4PointerDown} onChange={handleP4Change} />}
              {tipoVoo === "IFR" && <SectionTable items={PARTE_IV.IFR} section="p4" radios={p4Radios} totals={p4.if} label="b. VOO IFR" onPointerDown={handleP4PointerDown} onChange={handleP4Change} />}
              {tipoVoo === "OVN" && <SectionTable items={PARTE_IV.OVN} section="p4" radios={p4Radios} totals={p4.ov} label="c. VOO OVN" onPointerDown={handleP4PointerDown} onChange={handleP4Change} />}
              {tipoVoo === "TECNICO" && <SectionTable items={PARTE_IV.TECNICO} section="p4" radios={p4Radios} totals={p4.te} label="d. VOO TÉCNICO" onPointerDown={handleP4PointerDown} onChange={handleP4Change} />}
              {tipoVoo === "REGULAR" && <div style={{padding:"16px", color:"var(--fgr-muted)", fontFamily:"var(--fgr-mono)", fontSize:"13px"}}>Nenhuma sub-seção adicional para Voo Regular.</div>}
            </div>

            <div className="fgr-box" style={{margin:"10px", borderRadius:"18px"}}>
              <div className="fgr-box-h"><b>PARTE V — Cálculo do risco</b><span>Prob (Mín/Máx) = Total Geral | Risco = Prob × Gravidade</span></div>
              <div className="fgr-partv-grid">
                <div className="fgr-calcbox">
                  <div className="fgr-h">1. Cálculo da Gravidade</div>
                  <div className="fgr-c">
                    <p className="fgr-small">Iniciar com <b>Valor Básico Inicial</b> (1) e somar os itens aplicáveis.<br /><b>Automático:</b> se escolher <b>Voo de Instrução</b>, marca "Voo de Instrução (+2)". Se escolher <b>OVN</b>, marca "Voo OVN (+2)".</p>
                    <table className="fgr-gravlist">
                      <thead><tr><th className="fgr-colV">Item</th><th className="fgr-colP">Peso</th></tr></thead>
                      <tbody>
                        {GRAVIDADE.map(g => <tr key={g.id}>{g.fixed ? <><td>{g.text}</td><td className="fgr-center"><b>{g.pts}</b></td></> : <><td><label className="fgr-r-inline"><input type="checkbox" checked={!!effectiveGrav[g.id]} onChange={e => { setGravidade(prev=>({...prev,[g.id]:e.target.checked})); updateStamp(); }} disabled={!!g.autoByTipo} /><span>{g.text}</span></label></td><td className="fgr-center"><b>+{g.pts}</b></td></>}</tr>)}
                        <tr><td><b>Total Gravidade</b></td><td className="fgr-center"><b>{gravTotal}</b></td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="fgr-calcbox">
                  <div className="fgr-h">2. Cálculo do Risco</div>
                  <div className="fgr-c">
                    <div className="fgr-calcrow"><div><b>PROBABILIDADE</b> (Mín / Máx)</div><div className="fgr-val">Mín: <b>{tgMin}</b> | Máx: <b>{tgMax}</b></div></div>
                    <div className="fgr-calcrow"><div><b>GRAVIDADE</b></div><div className="fgr-val"><b>{gravTotal}</b></div></div>
                    <div className="fgr-risk-highlight" aria-label="Risco máximo e mínimo"><div className="fgr-title">Risco (Destaque)</div><div className="fgr-nums"><div className="fgr-boxn">Risco Mín<br /><b>{riskMin}</b></div><div className="fgr-boxn">Risco Máx<br /><b>{riskMax}</b></div></div></div>
                    <div style={{marginTop:"6px"}}><b>3. Aplicação de ações de controle do risco</b><table className="fgr-riskband"><thead><tr><th colSpan={2} className="fgr-center">FAIXA DE RISCO</th><th className="fgr-center">GRAU</th><th>Possibilidade</th><th className="fgr-center">Decisão</th></tr><tr><th className="fgr-center">Voos da Parte III</th><th className="fgr-center">Voos da Parte III + IV</th><th className="fgr-center"></th><th></th><th className="fgr-center"></th></tr></thead><tbody><tr><td className="fgr-center">0 – 44</td><td className="fgr-center">0 – 49</td><td className="fgr-center"><div className="fgr-chip-wrap"><span className="fgr-chip low">Baixo</span></div></td><td>Monitorar a variação do risco durante a missão</td><td className="fgr-center">Cmt Missão Área / PO/PI</td></tr><tr><td className="fgr-center">45 – 89</td><td className="fgr-center">50 – 94</td><td className="fgr-center"><div className="fgr-chip-wrap"><span className="fgr-chip med">Médio</span></div></td><td>Ajustar para a próxima missão e monitorar a variação do risco durante a missão</td><td className="fgr-center">Cmt SU</td></tr><tr><td className="fgr-center">90 – 119</td><td className="fgr-center">95 – 124</td><td className="fgr-center"><div className="fgr-chip-wrap"><span className="fgr-chip high">Alto</span></div></td><td>Ajustar antes da missão (*)</td><td className="fgr-center">Cmt U.Ae</td></tr><tr><td className="fgr-center">&gt; de 120</td><td className="fgr-center">&gt; de 125</td><td className="fgr-center"><div className="fgr-chip-wrap"><span className="fgr-chip vhigh">Muito Alto</span></div></td><td>Adiar e replanejar (*)</td><td className="fgr-center">Cmt U.Ae</td></tr></tbody></table><p className="fgr-small" style={{marginTop:"6px"}}>(*) Caso o grau de risco não possa ser reajustado para valores abaixo de Alto, a decisão do prosseguimento da missão é exclusiva do Cmt OM.</p><div className="fgr-calcrow" style={{marginTop:"8px"}}><div><b>Grau sugerido (pelo Risco Máx)</b></div><div className="fgr-val"><b><span className={`fgr-chip ${grade.cls}`}>{grade.label}</span> (Risco Máx = {riskMax})</b></div></div></div>
                  </div>
                </div>
              </div>
              <div style={{padding:"10px"}}><b>4. Ações da tripulação para gerenciar os potenciais de risco presentes:</b><textarea value={mitigation} onChange={e => setMitigation(e.target.value)} placeholder="Descreva aqui as ações/medidas de mitigação..." style={{marginTop:"8px"}} /></div>
            </div>
          </div>
        </div>

        <div className="fgr-bottom-actions">
          <button
            className="fgr-btn-primary"
            type="button"
            onClick={handleSendFgr}
            disabled={sending}
            style={{ opacity: sending ? 0.7 : 1, minWidth: 140 }}
          >
            {sending ? "Enviando…" : "Enviar FGR"}
          </button>
          <button className="fgr-btn-primary" type="button" onClick={handleSendFgr} disabled={sending} style={{ opacity: sending ? 0.7 : 1, minWidth: 140 }}>
            {sending ? "Gerando..." : "Ver em PDF"}
          </button>
          {sendMsg && (
            <span style={{
              fontSize: 12, fontWeight: 600,
              color: sendMsg.ok ? "#15803d" : "#dc2626",
              background: sendMsg.ok ? "#f0fdf4" : "#fef2f2",
              border: `1px solid ${sendMsg.ok ? "#bbf7d0" : "#fecaca"}`,
              borderRadius: 8, padding: "6px 14px", whiteSpace: "nowrap",
            }}>
              {sendMsg.text}
            </span>
          )}
          <button type="button" onClick={handleReset}>Zerar tudo</button>
        </div>
      </div>
    </div>
  );
}

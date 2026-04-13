import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { FileText, Download, Send, Image as ImageIcon, UploadCloud, X, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { jsPDF } from "jspdf";
import { uploadRelprev } from "@/lib/relprev-storage";

export default function Relprev() {
  const [view, setView] = useState<"info" | "form">("info");
  const [sending, setSending] = useState(false);
  const [sendMsg, setSendMsg] = useState<{ text: string; ok: boolean } | null>(null);

  const [form, setForm] = useState({
    local: "",
    dataFato: "",
    horaFato: "",
    pessoal: "",
    situacao: "",
    posto: "",
    nomeGuerra: "",
    email: "",
  });

  const [mainImage, setMainImage] = useState<File | null>(null);
  const [mainImagePreview, setMainImagePreview] = useState<string | null>(null);
  const mainImageInputRef = useRef<HTMLInputElement>(null);

  const [extraFiles, setExtraFiles] = useState<File[]>([]);
  const extraFilesInputRef = useRef<HTMLInputElement>(null);

  const mockRelprevs = [
    { id: "REL-2026-004", date: "12/05/2026", status: "Em Análise", type: "Manutenção", desc: "Ferramenta esquecida próxima ao rotor de cauda durante pré-voo." },
    { id: "REL-2026-003", date: "28/04/2026", status: "Concluído", type: "Operacional", desc: "Aproximação de aeronave civil não identificada durante circuito de tráfego." },
    { id: "REL-2026-002", date: "15/04/2026", status: "Concluído", type: "Meteorologia", desc: "Cortante de vento severa não reportada na aproximação final." },
  ];

  function handleFormChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleMainImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setMainImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setMainImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  }

  function handleExtraFilesChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setExtraFiles(prev => [...prev, ...newFiles]);
    }
  }

  function removeExtraFile(index: number) {
    setExtraFiles(prev => prev.filter((_, i) => i !== index));
  }

  const getFileBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.local || !form.dataFato || !form.pessoal || !form.situacao) {
      setSendMsg({ text: "Preencha os campos obrigatórios (*)", ok: false });
      return;
    }

    setSending(true);
    setSendMsg(null);

    try {
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const W = 210;
      const M = 15;
      let y = 20;

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(16);
      pdf.text("Relato de Prevenção", W / 2, y, { align: "center" });
      y += 8;
      pdf.setFontSize(12);
      pdf.setFont("helvetica", "normal");
      pdf.text("Batalhão Guerreiro", W / 2, y, { align: "center" });
      y += 15;

      pdf.setFontSize(10);
      const addField = (label: string, value: string) => {
        pdf.setFont("helvetica", "bold");
        pdf.text(label, M, y);
        pdf.setFont("helvetica", "normal");
        const lines = pdf.splitTextToSize(value || "Não informado", W - M * 2);
        y += 6;
        pdf.text(lines, M, y);
        y += lines.length * 5 + 2;
      };

      addField("Local:", form.local);
      addField("Data e Horário do Fato:", `${form.dataFato} ${form.horaFato}`);
      addField("Pessoal envolvido e/ou aeronave:", form.pessoal);

      pdf.setFont("helvetica", "bold");
      pdf.text("Situação:", M, y);
      y += 6;
      pdf.setFont("helvetica", "normal");
      const situacaoLines = pdf.splitTextToSize(form.situacao, W - M * 2);
      pdf.text(situacaoLines, M, y);
      y += situacaoLines.length * 5 + 5;

      const relatorInfo = form.posto || form.nomeGuerra
        ? `${form.posto} ${form.nomeGuerra}`.trim()
        : "Anônimo";
      addField("Identificação do Relator:", relatorInfo);
      addField("E-mail para retorno:", form.email);

      // Process main image
      if (mainImagePreview && mainImage) {
        try {
          if (y > 200) { pdf.addPage(); y = 20; }
          pdf.setFont("helvetica", "bold");
          pdf.text("Imagem Anexada:", M, y);
          y += 5;
          // Only add jpeg or png to pdf safely
          if (mainImage.type === "image/jpeg" || mainImage.type === "image/png") {
            const format = mainImage.type === "image/jpeg" ? "JPEG" : "PNG";
            pdf.addImage(mainImagePreview, format, M, y, 100, 100 * (3/4));
            y += 80;
          } else {
             pdf.setFont("helvetica", "normal");
             pdf.text(`[Imagem anexa: ${mainImage.name} - formato não suportado no PDF]`, M, y);
             y += 10;
          }
        } catch (e) {
          console.error("Error adding main image to PDF", e);
        }
      }

      // Process extra images if they are images
      for (const file of extraFiles) {
        if (file.type.startsWith("image/")) {
          try {
            if (y > 220) { pdf.addPage(); y = 20; }
            const b64 = await getFileBase64(file);
            if (file.type === "image/jpeg" || file.type === "image/png") {
               const format = file.type === "image/jpeg" ? "JPEG" : "PNG";
               pdf.addImage(b64, format, M, y, 80, 80 * (3/4));
               y += 65;
            } else {
               pdf.text(`[Arquivo anexo: ${file.name}]`, M, y);
               y+= 10;
            }
          } catch(e) {
             console.error("Error adding extra file", e);
          }
        } else {
           if (y > 280) { pdf.addPage(); y = 20; }
           pdf.text(`[Arquivo anexo: ${file.name}]`, M, y);
           y+= 10;
        }
      }

      const pdfBase64 = pdf.output("datauristring").split(",")[1];
      const safeData = form.dataFato.replace(/\//g, "-") || new Date().toISOString().split("T")[0];
      const filename = `RELPREV_${safeData}_${Date.now()}.pdf`;

      await uploadRelprev({ filename, pdfBase64 });

      setSendMsg({ text: "RELPREV enviado com sucesso!", ok: true });
      setTimeout(() => {
        setView("info");
        setForm({ local: "", dataFato: "", horaFato: "", pessoal: "", situacao: "", posto: "", nomeGuerra: "", email: "" });
        setMainImage(null);
        setMainImagePreview(null);
        setExtraFiles([]);
        setSendMsg(null);
      }, 2500);

    } catch (error: any) {
      console.error(error);
      setSendMsg({ text: error.message || "Erro ao enviar", ok: false });
    } finally {
      setSending(false);
    }
  }

  if (view === "form") {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container mx-auto p-4 md:p-8 max-w-3xl">
        <Button variant="ghost" onClick={() => setView("info")} className="mb-6 -ml-4 gap-2">
          <ArrowLeft className="w-4 h-4" /> Voltar
        </Button>

        <div className="bg-card border border-border shadow-sm rounded-xl overflow-hidden">
          <div className="bg-primary/5 p-8 text-center border-b border-border">
            <h1 className="text-3xl font-bold text-foreground">Relato de Prevenção</h1>
            <p className="text-muted-foreground mt-2">Batalhão Guerreiro</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-8">
            <div className="space-y-3">
              <label className="text-sm font-semibold">Local: <span className="text-destructive">*</span></label>
              <Input name="local" value={form.local} onChange={handleFormChange} placeholder="Onde ocorreu?" className="max-w-md" />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold">Data e Horário do Fato <span className="text-destructive">*</span></label>
              <div className="flex gap-4 max-w-md">
                <Input type="date" name="dataFato" value={form.dataFato} onChange={handleFormChange} className="flex-1" />
                <Input type="time" name="horaFato" value={form.horaFato} onChange={handleFormChange} className="w-32" />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold">Pessoal envolvido e/ou aeronave <span className="text-destructive">*</span></label>
              <Input name="pessoal" value={form.pessoal} onChange={handleFormChange} placeholder="Ex: Tripulação do EB-1025" className="max-w-md" />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold">Situação: <span className="text-destructive">*</span></label>
              <Textarea
                name="situacao"
                value={form.situacao}
                onChange={handleFormChange}
                placeholder="Descreva a situação detalhadamente..."
                className="min-h-[150px] resize-y"
              />
            </div>

            {/* Main Image Upload Area */}
            <div
              className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:bg-muted/50 transition-colors cursor-pointer"
              onClick={() => mainImageInputRef.current?.click()}
            >
              <input type="file" accept="image/*" className="hidden" ref={mainImageInputRef} onChange={handleMainImageChange} />
              {mainImagePreview ? (
                <div className="flex flex-col items-center gap-4">
                  <img src={mainImagePreview} alt="Preview" className="max-h-48 rounded shadow-sm" />
                  <p className="text-sm font-medium text-primary">Alterar Imagem</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <ImageIcon className="w-8 h-8 mb-2 opacity-50" />
                  <p className="font-medium text-foreground">Selecionar Imagem</p>
                  <p className="text-xs">Clique para selecionar uma imagem</p>
                </div>
              )}
            </div>

            {/* Extra Files Upload Area */}
            <div className="space-y-3">
              <label className="text-sm font-medium">Caso precise anexar mais fotos ou arquivos, utilize o espaço abaixo</label>
              <div
                className="border-2 border-dashed border-border rounded-xl p-6 text-center hover:bg-muted/50 transition-colors cursor-pointer"
                onClick={() => extraFilesInputRef.current?.click()}
              >
                <input type="file" multiple className="hidden" ref={extraFilesInputRef} onChange={handleExtraFilesChange} />
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <UploadCloud className="w-6 h-6 mb-1 opacity-50" />
                  <p className="font-medium text-foreground">Pesquisar Arquivos</p>
                  <p className="text-xs">Clique para adicionar mais arquivos</p>
                </div>
              </div>

              {extraFiles.length > 0 && (
                <div className="mt-4 space-y-2">
                  {extraFiles.map((file, i) => (
                    <div key={i} className="flex items-center justify-between p-2 bg-muted rounded text-sm">
                      <span className="truncate max-w-[80%]">{file.name}</span>
                      <Button type="button" variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={(e) => { e.stopPropagation(); removeExtraFile(i); }}>
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border">
              <div className="space-y-3">
                <label className="text-sm font-semibold text-muted-foreground">Identificação do Relator (opcional)</label>
                <div className="flex gap-2">
                  <Input name="posto" value={form.posto} onChange={handleFormChange} placeholder="Posto / Grad." className="w-1/3" />
                  <Input name="nomeGuerra" value={form.nomeGuerra} onChange={handleFormChange} placeholder="Nome de Guerra" className="flex-1" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-sm font-semibold text-muted-foreground">E-mail para retorno (opcional)</label>
                <Input type="email" name="email" value={form.email} onChange={handleFormChange} placeholder="exemplo@exemplo.com" />
              </div>
            </div>

            <div className="flex items-center justify-end gap-4 pt-6">
              {sendMsg && (
                <span className={`text-sm font-medium ${sendMsg.ok ? "text-green-600" : "text-destructive"}`}>
                  {sendMsg.text}
                </span>
              )}
              <Button type="submit" className="w-32 bg-green-600 hover:bg-green-700 text-white" disabled={sending}>
                {sending ? "Enviando..." : "Enviar"}
              </Button>
            </div>
          </form>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container mx-auto p-4 md:p-8 max-w-5xl">
      <header className="mb-8 border-b border-border pb-4">
        <h1 className="text-3xl font-bold uppercase tracking-wider text-foreground flex items-center gap-3">
          <FileText className="text-primary w-8 h-8" /> RELPREV
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">Relatório de Prevenção de Acidentes</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <section className="space-y-4">
            <h2 className="text-xl font-bold uppercase text-primary border-l-4 border-primary pl-3">O que é o RELPREV?</h2>
            <div className="bg-card p-6 border border-border rounded-lg leading-relaxed text-foreground/90 space-y-4">
              <p>O RELPREV é a ferramenta básica, voluntária e, se desejado, anônima, do Sistema de Investigação e Prevenção de Acidentes Aeronáuticos (SIPAER).</p>
              <p>Seu propósito é relatar situações de perigo ou ocorrências que possam afetar a segurança de voo, permitindo que a Seção de Investigação e Prevenção de Acidentes Aeronáuticos (SIPAA) do 2º BAvEx atue preventivamente.</p>
              <div className="bg-destructive/10 p-4 border border-destructive/20 rounded">
                <p className="font-bold text-destructive uppercase text-sm mb-1">Princípio Não-Punitivo</p>
                <p className="text-sm">O RELPREV possui caráter exclusivamente preventivo. As informações nele contidas não serão utilizadas para fins disciplinares ou punitivos.</p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold uppercase text-primary border-l-4 border-primary pl-3">Registros Recentes (Descaracterizados)</h2>
            <div className="space-y-3">
              {mockRelprevs.map((rel) => (
                <Card key={rel.id} className="bg-card/50 border-border">
                  <CardContent className="p-4 flex flex-col md:flex-row gap-4 justify-between md:items-center">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-sm font-bold">{rel.id}</span>
                        <Badge variant={rel.status === 'Concluído' ? 'secondary' : 'default'} className="text-[10px]">
                          {rel.status}
                        </Badge>
                      </div>
                      <p className="text-sm">{rel.desc}</p>
                    </div>
                    <div className="text-right text-sm text-muted-foreground whitespace-nowrap">
                      <div>{rel.date}</div>
                      <div>{rel.type}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <Card className="border-primary/50 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-lg uppercase text-primary">Ações</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                onClick={() => setView("form")}
                className="w-full font-bold h-12 uppercase tracking-wide gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Send className="w-4 h-4" /> Preencher RELPREV Online
              </Button>
              <Button variant="outline" className="w-full gap-2">
                <Download className="w-4 h-4" /> Formulário Físico (PDF)
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg uppercase">Instruções</CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-3 text-muted-foreground">
              <p><strong>1. Identificação:</strong> Preencha seus dados apenas se desejar receber feedback (Opcional).</p>
              <p><strong>2. Descrição:</strong> Seja claro e objetivo. Foque nos fatos, não em opiniões.</p>
              <p><strong>3. Sugestão:</strong> Proponha medidas que poderiam ter evitado a situação.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}

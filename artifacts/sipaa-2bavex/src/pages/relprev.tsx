import { motion } from "framer-motion";
import { FileText, Download, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Relprev() {
  const mockRelprevs = [
    { id: "REL-2026-004", date: "12/05/2026", status: "Em Análise", type: "Manutenção", desc: "Ferramenta esquecida próxima ao rotor de cauda durante pré-voo." },
    { id: "REL-2026-003", date: "28/04/2026", status: "Concluído", type: "Operacional", desc: "Aproximação de aeronave civil não identificada durante circuito de tráfego." },
    { id: "REL-2026-002", date: "15/04/2026", status: "Concluído", type: "Meteorologia", desc: "Cortante de vento severa não reportada na aproximação final." },
  ];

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
              <Button className="w-full font-bold h-12 uppercase tracking-wide gap-2 bg-primary hover:bg-primary/90 text-primary-foreground" data-testid="btn-enviar-relprev">
                <Send className="w-4 h-4" /> Enviar RELPREV
              </Button>
              <Button variant="outline" className="w-full gap-2" data-testid="btn-download-relprev">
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

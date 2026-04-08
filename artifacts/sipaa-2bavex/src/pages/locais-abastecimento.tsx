import { motion } from "framer-motion";
import { MapPin, Fuel, Clock, Phone, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const fuelPoints = [
  {
    id: 1,
    name: "Base Aérea de São José dos Campos",
    icao: "SBSJ",
    lat: "23°13'S",
    lon: "045°51'W",
    elev: "2.120 ft",
    fuelTypes: ["JP-4", "A1"],
    hours: "24h / 7 dias",
    contact: "(12) 3900-XXXX",
    remarks: "Abastecimento autorizado para aeronaves militares. Solicitar com 2h de antecedência.",
    active: true,
  },
  {
    id: 2,
    name: "Aeródromo de Araraquara",
    icao: "SBAQ",
    lat: "21°48'S",
    lon: "048°08'W",
    elev: "2.334 ft",
    fuelTypes: ["JP-4"],
    hours: "0600–2200L",
    contact: "(16) 3330-XXXX",
    remarks: "Ponto de apoio logístico secundário. Autorização prévia do S3 obrigatória.",
    active: true,
  },
  {
    id: 3,
    name: "Aeródromo de Taubaté",
    icao: "SBTA",
    lat: "23°03'S",
    lon: "045°31'W",
    elev: "1.886 ft",
    fuelTypes: ["JP-4", "A1"],
    hours: "0600–2000L",
    contact: "(12) 3631-XXXX",
    remarks: "Disponível para operações de SAR e missões aprovadas pelo CMD.",
    active: true,
  },
  {
    id: 4,
    name: "Aeródromo de Cachoeira Paulista",
    icao: "SDCP",
    lat: "22°40'S",
    lon: "044°59'W",
    elev: "1.860 ft",
    fuelTypes: ["JP-4"],
    hours: "0700–1800L (dias úteis)",
    contact: "(12) 3101-XXXX",
    remarks: "Sob gerência do DAAe. Contato com antecedência de 24h.",
    active: false,
  },
  {
    id: 5,
    name: "Aeródromo de Campinas (Viracopos)",
    icao: "SBKP",
    lat: "23°00'S",
    lon: "047°08'W",
    elev: "2.170 ft",
    fuelTypes: ["A1", "JP-4"],
    hours: "24h / 7 dias",
    contact: "(19) 3725-XXXX",
    remarks: "Disponível para escalas de emergência. Coordenar com APP Campinas.",
    active: true,
  },
  {
    id: 6,
    name: "Aeródromo de Lorena",
    icao: "SWLO",
    lat: "22°41'S",
    lon: "045°06'W",
    elev: "2.001 ft",
    fuelTypes: ["A1"],
    hours: "0700–1700L",
    contact: "(12) 3152-XXXX",
    remarks: "Pista grass, limitação de MTOW. Verificar NOTAMs antes da missão.",
    active: true,
  },
];

export default function LocaisAbastecimento() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container mx-auto p-4 md:p-8 max-w-5xl">
      <header className="mb-8 border-b border-border pb-4">
        <h1 className="text-3xl font-bold uppercase tracking-wider text-foreground flex items-center gap-3">
          <Fuel className="text-primary w-8 h-8" /> Locais de Abastecimento
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">Pontos de apoio de combustível na área de operação do 2º BAvEx</p>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {[
          { label: "Pontos Ativos", value: fuelPoints.filter(f => f.active).length, color: "text-green-400" },
          { label: "Com JP-4", value: fuelPoints.filter(f => f.fuelTypes.includes("JP-4")).length, color: "text-primary" },
          { label: "Operação 24h", value: fuelPoints.filter(f => f.hours.includes("24h")).length, color: "text-accent" },
          { label: "Total Pontos", value: fuelPoints.length, color: "text-muted-foreground" },
        ].map((s) => (
          <div key={s.label} className="bg-card border border-border rounded-lg p-4 text-center" data-testid={`summary-${s.label.toLowerCase().replace(/\s+/g,'-')}`}>
            <p className={`text-3xl font-bold font-mono ${s.color}`}>{s.value}</p>
            <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Fuel Points Table (desktop) */}
      <div className="hidden md:block rounded-lg border border-border overflow-hidden mb-8">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-secondary">
              <th className="p-3 text-left font-bold text-muted-foreground uppercase text-xs tracking-wider">Aeródromo</th>
              <th className="p-3 text-left font-bold text-muted-foreground uppercase text-xs tracking-wider">ICAO</th>
              <th className="p-3 text-left font-bold text-muted-foreground uppercase text-xs tracking-wider">Combustível</th>
              <th className="p-3 text-left font-bold text-muted-foreground uppercase text-xs tracking-wider">Horário</th>
              <th className="p-3 text-left font-bold text-muted-foreground uppercase text-xs tracking-wider">Contato</th>
              <th className="p-3 text-center font-bold text-muted-foreground uppercase text-xs tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody>
            {fuelPoints.map((fp, i) => (
              <tr key={fp.id} className={`border-t border-border ${i % 2 === 0 ? '' : 'bg-card/50'}`} data-testid={`fuel-point-${fp.icao}`}>
                <td className="p-3 font-medium">{fp.name}</td>
                <td className="p-3 font-mono font-bold text-primary">{fp.icao}</td>
                <td className="p-3">
                  <div className="flex gap-1 flex-wrap">
                    {fp.fuelTypes.map(f => (
                      <Badge key={f} variant="outline" className="text-[10px] border-accent/50 text-accent">{f}</Badge>
                    ))}
                  </div>
                </td>
                <td className="p-3 text-sm text-muted-foreground">{fp.hours}</td>
                <td className="p-3 font-mono text-xs">{fp.contact}</td>
                <td className="p-3 text-center">
                  {fp.active ? (
                    <CheckCircle2 className="w-5 h-5 text-green-400 mx-auto" />
                  ) : (
                    <span className="text-muted-foreground text-xs">Limitado</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4 mb-8">
        {fuelPoints.map((fp) => (
          <Card key={fp.id} className={`${!fp.active ? 'opacity-70' : ''}`} data-testid={`fuel-card-${fp.icao}`}>
            <CardContent className="p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-bold">{fp.name}</p>
                  <p className="font-mono text-primary font-bold text-sm">{fp.icao}</p>
                </div>
                <CheckCircle2 className={`w-5 h-5 ${fp.active ? 'text-green-400' : 'text-muted-foreground'}`} />
              </div>
              <div className="flex flex-wrap gap-1">
                {fp.fuelTypes.map(f => (
                  <Badge key={f} variant="outline" className="text-[10px]">{f}</Badge>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-1"><Clock className="w-3 h-3" />{fp.hours}</div>
                <div className="flex items-center gap-1"><Phone className="w-3 h-3" />{fp.contact}</div>
                <div className="flex items-center gap-1"><MapPin className="w-3 h-3" />{fp.elev}</div>
              </div>
              <p className="text-xs text-muted-foreground italic border-t border-border pt-2">{fp.remarks}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-card border border-border rounded-lg p-4 text-sm text-muted-foreground">
        <p className="font-bold text-foreground/70 uppercase text-xs tracking-wider mb-2">Observações Gerais</p>
        <ul className="space-y-1">
          <li>• Sempre confirmar disponibilidade de JP-4 com antecedência mínima de 2 horas.</li>
          <li>• Aeronaves EC725 utilizam JP-4. Fennec pode operar com A1 em emergência.</li>
          <li>• Verificar NOTAMs antes de qualquer reabastecimento fora de base.</li>
          <li>• Em caso de emergência, qualquer aeródromo pode ser utilizado independente de autorização prévia.</li>
        </ul>
      </div>
    </motion.div>
  );
}

export type FgrRecord = {
  id: string;
  filename: string;
  missao: string;
  data: string;
  sentAt: number;
};

const API_BASE = "http://localhost:8080/api";

export async function uploadFgr(payload: { filename: string; missao: string; data: string; pdfBase64: string }) {
  const res = await fetch(`${API_BASE}/fgr/upload`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Falha ao enviar FGR");
  return res.json();
}

export async function listFgrs(): Promise<FgrRecord[]> {
  const res = await fetch(`${API_BASE}/fgr/list`);
  if (!res.ok) throw new Error("Falha ao listar FGRs");
  return res.json();
}

export function getFgrUrl(filename: string) {
  return `${API_BASE}/fgr/files/${encodeURIComponent(filename)}`;
}

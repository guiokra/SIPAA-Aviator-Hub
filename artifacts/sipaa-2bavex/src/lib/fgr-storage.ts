export type FgrRecord = {
  id: string;
  filename: string;
  missao: string;
  data: string;
  sentAt: number;
};

export async function uploadFgr(payload: {
  filename: string;
  missao: string;
  data: string;
  pdfBase64: string;
}): Promise<void> {
  const res = await fetch("/api/fgr/upload", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Falha ao enviar FGR: ${res.status}`);
}

export async function listFgrs(): Promise<FgrRecord[]> {
  const res = await fetch("/api/fgr/list");
  if (!res.ok) throw new Error("Falha ao listar FGRs");
  return res.json();
}

export function getFgrUrl(filename: string): string {
  return `/api/fgr/files/${encodeURIComponent(filename)}`;
}

export async function deleteFgr(filename: string): Promise<void> {
  const res = await fetch(`/api/fgr/files/${encodeURIComponent(filename)}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Falha ao excluir FGR");
}

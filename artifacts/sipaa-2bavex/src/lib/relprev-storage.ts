export type RelprevRecord = {
  id: string;
  filename: string;
  sentAt: number;
};

export async function uploadRelprev(payload: {
  filename: string;
  pdfBase64: string;
}): Promise<void> {
  const res = await fetch("/api/relprev/upload", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Falha ao enviar RELPREV: ${res.status}`);
}

export async function listRelprevs(): Promise<RelprevRecord[]> {
  const res = await fetch("/api/relprev/list");
  if (!res.ok) throw new Error("Falha ao listar RELPREVs");
  return res.json();
}

export function getRelprevUrl(filename: string): string {
  return `/api/relprev/files/${encodeURIComponent(filename)}`;
}

export async function deleteRelprev(filename: string): Promise<void> {
  const res = await fetch(`/api/relprev/files/${encodeURIComponent(filename)}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Falha ao excluir RELPREV");
}

import { Router, type IRouter } from "express";

const router: IRouter = Router();

type StoredFgr = {
  id: string;
  filename: string;
  missao: string;
  data: string;
  sentAt: number;
  pdfBase64: string;
};

const store = globalThis as typeof globalThis & { __fgrStore?: StoredFgr[] };
store.__fgrStore ??= [];

router.get("/fgr/list", (_req, res) => {
  res.json(
    store.__fgrStore!.map(({ pdfBase64, ...rest }) => rest).sort((a, b) => b.sentAt - a.sentAt),
  );
});

router.get("/fgr/files/:filename", (req, res) => {
  const file = store.__fgrStore!.find((item) => item.filename === req.params.filename);
  if (!file) {
    res.status(404).json({ error: "Arquivo não encontrado" });
    return;
  }
  const pdf = Buffer.from(file.pdfBase64, "base64");
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `inline; filename="${file.filename}"`);
  res.send(pdf);
});

router.post("/fgr/upload", async (req, res) => {
  const { filename, missao, data, pdfBase64 } = req.body ?? {};
  if (!filename || !pdfBase64) {
    res.status(400).json({ error: "filename e pdfBase64 são obrigatórios" });
    return;
  }
  const item: StoredFgr = {
    id: `${Date.now()}_${Math.random().toString(36).slice(2)}`,
    filename,
    missao: missao ?? "",
    data: data ?? "",
    sentAt: Date.now(),
    pdfBase64,
  };
  store.__fgrStore!.unshift(item);
  res.status(201).json({ id: item.id, filename: item.filename });
});

router.delete("/fgr/files/:filename", (req, res) => {
  const index = store.__fgrStore!.findIndex((item) => item.filename === req.params.filename);
  if (index === -1) {
    res.status(404).json({ error: "Arquivo não encontrado" });
    return;
  }
  const [removed] = store.__fgrStore!.splice(index, 1);
  res.json({ id: removed.id, filename: removed.filename });
});

export default router;

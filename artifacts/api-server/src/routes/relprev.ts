import { Router, type IRouter } from "express";

const router: IRouter = Router();

type StoredRelprev = {
  id: string;
  filename: string;
  sentAt: number;
  pdfBase64: string;
};

const store = globalThis as typeof globalThis & { __relprevStore?: StoredRelprev[] };
store.__relprevStore ??= [];

router.get("/relprev/list", (_req, res) => {
  res.json(
    store.__relprevStore!.map(({ pdfBase64, ...rest }) => rest).sort((a, b) => b.sentAt - a.sentAt),
  );
});

router.get("/relprev/files/:filename", (req, res) => {
  const file = store.__relprevStore!.find((item) => item.filename === req.params.filename);
  if (!file) {
    res.status(404).json({ error: "Arquivo não encontrado" });
    return;
  }
  const pdf = Buffer.from(file.pdfBase64, "base64");
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `inline; filename="${file.filename}"`);
  res.send(pdf);
});

router.post("/relprev/upload", async (req, res) => {
  const { filename, pdfBase64 } = req.body ?? {};
  if (!filename || !pdfBase64) {
    res.status(400).json({ error: "filename e pdfBase64 são obrigatórios" });
    return;
  }
  const item: StoredRelprev = {
    id: `${Date.now()}_${Math.random().toString(36).slice(2)}`,
    filename,
    sentAt: Date.now(),
    pdfBase64,
  };
  store.__relprevStore!.unshift(item);
  res.status(201).json({ id: item.id, filename: item.filename });
});

router.delete("/relprev/files/:filename", (req, res) => {
  const index = store.__relprevStore!.findIndex((item) => item.filename === req.params.filename);
  if (index === -1) {
    res.status(404).json({ error: "Arquivo não encontrado" });
    return;
  }
  const [removed] = store.__relprevStore!.splice(index, 1);
  res.json({ id: removed.id, filename: removed.filename });
});

export default router;

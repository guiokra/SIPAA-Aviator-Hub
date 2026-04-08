import { useState, useEffect } from "react";
import { Shield, Lock, FileText, Download, Eye, Trash2, LogOut, Inbox } from "lucide-react";
import { listFgrs, getFgrBlob, deleteFgr, type FgrRecord } from "@/lib/fgr-storage";

const ADMIN_PASSWORD = "sipaa2bavex";

type FgrMeta = Omit<FgrRecord, "blob">;

export default function Admin() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [records, setRecords] = useState<FgrMeta[]>([]);
  const [loading, setLoading] = useState(false);

  async function loadRecords() {
    setLoading(true);
    try {
      const list = await listFgrs();
      setRecords(list);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (authenticated) loadRecords();
  }, [authenticated]);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setError("");
    } else {
      setError("Senha incorreta. Tente novamente.");
      setPassword("");
    }
  }

  async function handleView(id: string, filename: string) {
    const blob = await getFgrBlob(id);
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const win = window.open(url, "_blank");
    if (win) win.focus();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  async function handleDownload(id: string, filename: string) {
    const blob = await getFgrBlob(id);
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  async function handleDelete(id: string) {
    if (!confirm("Excluir este FGR? Esta ação não pode ser desfeita.")) return;
    await deleteFgr(id);
    await loadRecords();
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4"
        style={{ background: "linear-gradient(135deg, #0b1220 0%, #111a2e 100%)" }}>
        <div style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 24,
          padding: "48px 40px",
          width: "100%",
          maxWidth: 400,
          backdropFilter: "blur(12px)",
          boxShadow: "0 32px 64px rgba(0,0,0,0.4)",
        }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: "50%",
              background: "rgba(245,158,11,0.15)",
              border: "1px solid rgba(245,158,11,0.3)",
              marginBottom: 16,
            }}>
              <Lock style={{ width: 28, height: 28, color: "#f59e0b" }} />
            </div>
            <h1 style={{ color: "#fff", fontSize: 22, fontWeight: 800, margin: 0, letterSpacing: "0.05em" }}>
              ÁREA ADMIN
            </h1>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginTop: 8 }}>
              SIPAA 2º BAvEx — Acesso restrito
            </p>
          </div>

          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 8 }}>
                Senha de acesso
              </label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Digite a senha..."
                autoFocus
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  borderRadius: 12,
                  border: error ? "1px solid #ef4444" : "1px solid rgba(255,255,255,0.15)",
                  background: "rgba(255,255,255,0.07)",
                  color: "#fff",
                  fontSize: 14,
                  outline: "none",
                  boxSizing: "border-box",
                  letterSpacing: "0.1em",
                }}
              />
              {error && (
                <p style={{ color: "#ef4444", fontSize: 12, marginTop: 6, marginBottom: 0 }}>{error}</p>
              )}
            </div>
            <button
              type="submit"
              style={{
                padding: "13px 0",
                borderRadius: 12,
                border: "none",
                background: "linear-gradient(135deg, #f59e0b, #d97706)",
                color: "#0b1220",
                fontWeight: 800,
                fontSize: 14,
                cursor: "pointer",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              Entrar
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8", padding: "32px 16px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 28,
          background: "linear-gradient(135deg, #0b1220, #111a2e)",
          borderRadius: 20,
          padding: "20px 24px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{
              background: "rgba(245,158,11,0.15)",
              border: "1px solid rgba(245,158,11,0.3)",
              borderRadius: "50%",
              padding: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <Shield style={{ width: 22, height: 22, color: "#f59e0b" }} />
            </div>
            <div>
              <h1 style={{ color: "#fff", fontSize: 18, fontWeight: 800, margin: 0, letterSpacing: "0.05em" }}>
                Painel Admin — FGRs Recebidos
              </h1>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, margin: 0 }}>SIPAA 2º BAvEx</p>
            </div>
          </div>
          <button
            onClick={() => setAuthenticated(false)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "9px 16px",
              borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.15)",
              background: "rgba(255,255,255,0.06)",
              color: "rgba(255,255,255,0.7)",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            <LogOut style={{ width: 15, height: 15 }} />
            Sair
          </button>
        </div>

        <div style={{
          background: "#fff",
          borderRadius: 20,
          border: "1px solid #e2e8f0",
          overflow: "hidden",
          boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
        }}>
          <div style={{
            padding: "16px 20px",
            borderBottom: "1px solid #e2e8f0",
            background: "linear-gradient(180deg, #fbfdff, #f3f7fb)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Inbox style={{ width: 18, height: 18, color: "#1d4ed8" }} />
              <span style={{ fontWeight: 800, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.07em", color: "#0f1728" }}>
                FGRs Recebidos
              </span>
            </div>
            <span style={{ fontFamily: "monospace", fontSize: 12, color: "#5f6f85" }}>
              {records.length} arquivo{records.length !== 1 ? "s" : ""}
            </span>
          </div>

          {loading ? (
            <div style={{ padding: 48, textAlign: "center", color: "#5f6f85", fontSize: 14 }}>
              Carregando...
            </div>
          ) : records.length === 0 ? (
            <div style={{ padding: 56, textAlign: "center" }}>
              <FileText style={{ width: 40, height: 40, color: "#cbd5e1", margin: "0 auto 12px" }} />
              <p style={{ color: "#94a3b8", fontSize: 14, margin: 0 }}>
                Nenhum FGR recebido ainda.
              </p>
              <p style={{ color: "#cbd5e1", fontSize: 12, marginTop: 4 }}>
                Os formulários enviados aparecerão aqui.
              </p>
            </div>
          ) : (
            <div>
              {records.map((rec, idx) => (
                <div
                  key={rec.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "14px 20px",
                    borderBottom: idx < records.length - 1 ? "1px solid #f0f4f8" : "none",
                    transition: "background 0.15s",
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{
                    background: "#eff6ff",
                    border: "1px solid #bfdbfe",
                    borderRadius: 10,
                    padding: "8px 10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <FileText style={{ width: 18, height: 18, color: "#1d4ed8" }} />
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{
                      margin: 0,
                      fontWeight: 700,
                      fontSize: 13,
                      color: "#0f1728",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}>
                      {rec.filename}
                    </p>
                    <p style={{ margin: "3px 0 0", fontSize: 12, color: "#5f6f85", fontFamily: "monospace" }}>
                      Missão: {rec.missao || "—"} · Enviado em {new Date(rec.sentAt).toLocaleString("pt-BR")}
                    </p>
                  </div>

                  <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                    <button
                      onClick={() => handleView(rec.id, rec.filename)}
                      title="Visualizar PDF"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "8px 13px",
                        borderRadius: 9,
                        border: "1px solid #bfdbfe",
                        background: "#eff6ff",
                        color: "#1d4ed8",
                        fontSize: 12,
                        fontWeight: 700,
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                      }}
                    >
                      <Eye style={{ width: 14, height: 14 }} />
                      Ver
                    </button>
                    <button
                      onClick={() => handleDownload(rec.id, rec.filename)}
                      title="Baixar PDF"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "8px 13px",
                        borderRadius: 9,
                        border: "1px solid #bbf7d0",
                        background: "#f0fdf4",
                        color: "#15803d",
                        fontSize: 12,
                        fontWeight: 700,
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                      }}
                    >
                      <Download style={{ width: 14, height: 14 }} />
                      Baixar
                    </button>
                    <button
                      onClick={() => handleDelete(rec.id)}
                      title="Excluir"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 36,
                        height: 36,
                        borderRadius: 9,
                        border: "1px solid #fecaca",
                        background: "#fef2f2",
                        color: "#dc2626",
                        cursor: "pointer",
                      }}
                    >
                      <Trash2 style={{ width: 14, height: 14 }} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <p style={{ textAlign: "center", color: "#94a3b8", fontSize: 12, marginTop: 20 }}>
          Os FGRs são armazenados localmente neste dispositivo.
        </p>
      </div>
    </div>
  );
}

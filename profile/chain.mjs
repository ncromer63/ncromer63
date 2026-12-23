// Zincir: hash = SHA-256(onceki hash | tarih | baslik | alt yazi)
import { createHash } from "node:crypto";
export const build = rows => rows.reduce((c, r) => { const prev = c.at(-1)?.hash ?? "0".repeat(64); c.push({ row: r, prev, hash: createHash("sha256").update([prev, ...r].join("|")).digest("hex") }); return c; }, []);

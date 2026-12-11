import dns from "node:dns/promises";
import net from "node:net";

const MAX_PLAYLIST_BYTES = 8 * 1024 * 1024;
const FETCH_TIMEOUT_MS = 15_000;

function isPrivateIp(address: string) {
  const version = net.isIP(address);
  if (version === 4) {
    const [a, b] = address.split(".").map(Number);
    return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a >= 224 && a <= 255);
  }
  if (version === 6) {
    const normalized = address.toLowerCase();
    return normalized === "::1" || normalized === "::" || normalized.startsWith("fc") || normalized.startsWith("fd") || normalized.startsWith("fe8") || normalized.startsWith("fe9") || normalized.startsWith("fea") || normalized.startsWith("feb") || normalized.startsWith("ff");
  }
  return false;
}

export function parsePlaylistTarget(raw: string) {
  try {
    const target = new URL(raw.trim());
    const hostname = target.hostname.toLowerCase();
    if (!((target.protocol === "http:" || target.protocol === "https:") && hostname && !target.username && !target.password)) return null;
    if (hostname === "localhost" || hostname.endsWith(".local") || hostname.endsWith(".internal") || isPrivateIp(hostname)) return null;
    return target;
  } catch {
    return null;
  }
}

export async function fetchPlaylistText(raw: string) {
  const target = parsePlaylistTarget(raw);
  if (!target) throw new Error("رابط القائمة غير صالح أو يشير إلى عنوان محلي");

  const addresses = await dns.lookup(target.hostname, { all: true, verbatim: true });
  if (addresses.some(({ address }) => isPrivateIp(address))) throw new Error("تم رفض عنوان الخادم لأسباب أمنية");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const response = await fetch(target, { redirect: "error", signal: controller.signal, headers: { Accept: "audio/x-mpegurl, application/vnd.apple.mpegurl, text/plain, */*" } });
    if (!response.ok) throw new Error(`تعذر جلب القائمة (HTTP ${response.status})`);
    const contentLength = Number(response.headers.get("content-length") || 0);
    if (contentLength > MAX_PLAYLIST_BYTES) throw new Error("حجم القائمة أكبر من الحد المسموح");
    const text = await response.text();
    if (Buffer.byteLength(text, "utf8") > MAX_PLAYLIST_BYTES) throw new Error("حجم القائمة أكبر من الحد المسموح");
    return text;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw new Error("انتهت مهلة جلب القائمة");
    throw error instanceof Error ? error : new Error("تعذر جلب القائمة");
  } finally {
    clearTimeout(timeout);
  }
}

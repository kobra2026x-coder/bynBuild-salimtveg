export type ParsedChannel = {
  id: string;
  name: string;
  streamUrl: string;
  logoUrl?: string;
  groupTitle?: string;
  tvgId?: string;
};

export type ParseResult = { channels: ParsedChannel[]; warnings: string[] };

function attribute(line: string, key: string) {
  const match = line.match(new RegExp(`${key}="([^"]*)"`, "i"));
  return match?.[1]?.trim() || undefined;
}

function cleanText(value: string) {
  return value.replace(/^\uFEFF/, "").trim();
}

export function parseM3U(input: string): ParseResult {
  const warnings: string[] = [];
  const channels: ParsedChannel[] = [];
  const lines = input.replace(/\r/g, "").split("\n").map(cleanText).filter(Boolean);
  if (lines.length === 0) return { channels, warnings: ["القائمة فارغة"] };
  if (!lines.some((line) => line.toUpperCase().startsWith("#EXTM3U"))) warnings.push("لم يتم العثور على ترويسة #EXTM3U");

  let pending: Omit<ParsedChannel, "id" | "streamUrl"> | null = null;
  for (const line of lines) {
    if (line.toUpperCase().startsWith("#EXTINF")) {
      const comma = line.indexOf(",");
      const name = comma >= 0 ? cleanText(line.slice(comma + 1)) : "قناة بدون اسم";
      pending = { name, logoUrl: attribute(line, "tvg-logo"), groupTitle: attribute(line, "group-title"), tvgId: attribute(line, "tvg-id") };
      continue;
    }
    if (line.startsWith("#")) continue;
    if (!/^https?:\/\//i.test(line)) {
      warnings.push(`تم تجاهل رابط غير صالح: ${line.slice(0, 60)}`);
      pending = null;
      continue;
    }
    const streamUrl = line;
    const name = pending?.name || `قناة ${channels.length + 1}`;
    channels.push({ id: `${channels.length}-${name}-${streamUrl}`, name, streamUrl, logoUrl: pending?.logoUrl, groupTitle: pending?.groupTitle, tvgId: pending?.tvgId });
    pending = null;
  }
  if (pending !== null) warnings.push(`لم يتم العثور على رابط للبث: ${pending.name}`);
  return { channels, warnings };
}

export function isPlaylistUrl(value: string) {
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

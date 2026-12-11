import { describe, expect, it } from "vitest";

import { isPlaylistUrl, parseM3U } from "./iptv-parser";

describe("parseM3U", () => {
  it("parses channel metadata and stream URLs", () => {
    const result = parseM3U(`#EXTM3U\n#EXTINF:-1 tvg-id="news" tvg-logo="https://img.test/news.png" group-title="أخبار",قناة الأخبار\nhttps://stream.test/news.m3u8`);
    expect(result.channels).toHaveLength(1);
    expect(result.channels[0]).toMatchObject({ name: "قناة الأخبار", tvgId: "news", groupTitle: "أخبار", streamUrl: "https://stream.test/news.m3u8" });
    expect(result.warnings).toHaveLength(0);
  });

  it("keeps parsing after an invalid stream and reports a warning", () => {
    const result = parseM3U("#EXTM3U\n#EXTINF:-1,قناة غير صالحة\nfile.m3u8\n#EXTINF:-1,قناة سليمة\nhttps://stream.test/live");
    expect(result.channels).toHaveLength(1);
    expect(result.channels[0].name).toBe("قناة سليمة");
    expect(result.warnings.some((warning) => warning.includes("غير صالح"))).toBe(true);
  });
});

describe("isPlaylistUrl", () => {
  it("accepts only http and https URLs", () => {
    expect(isPlaylistUrl("https://example.test/list.m3u")).toBe(true);
    expect(isPlaylistUrl("file:///tmp/list.m3u")).toBe(false);
    expect(isPlaylistUrl("not-a-url")).toBe(false);
  });
});

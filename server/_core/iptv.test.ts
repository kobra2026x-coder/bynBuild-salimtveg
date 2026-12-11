import { describe, expect, it } from "vitest";

import { parsePlaylistTarget } from "./iptv";

describe("parsePlaylistTarget", () => {
  it("accepts public http and https playlist URLs", () => {
    expect(parsePlaylistTarget("https://example.com/playlist.m3u")?.hostname).toBe("example.com");
    expect(parsePlaylistTarget("http://stream.example.org/list.m3u")?.protocol).toBe("http:");
  });

  it("rejects credentials and local network targets", () => {
    expect(parsePlaylistTarget("https://user:pass@example.com/list.m3u")).toBeNull();
    expect(parsePlaylistTarget("http://127.0.0.1:3000/list.m3u")).toBeNull();
    expect(parsePlaylistTarget("http://localhost/list.m3u")).toBeNull();
    expect(parsePlaylistTarget("http://192.168.1.10/list.m3u")).toBeNull();
  });
});

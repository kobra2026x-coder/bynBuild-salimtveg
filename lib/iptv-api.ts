import { apiCall } from "@/lib/_core/api";

export async function fetchPlaylist(url: string) {
  return apiCall<{ content: string; fetchedAt: number }>("/api/iptv/fetch", {
    method: "POST",
    body: JSON.stringify({ url }),
  });
}

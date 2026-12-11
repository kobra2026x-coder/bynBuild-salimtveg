import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { MediaCard, SalimShell, SectionHeading, salimColors } from "@/components/salim-tv/SalimShell";
import { previewChannels } from "@/lib/salim-tv-data";
import { isPlaylistUrl, parseM3U } from "@/lib/iptv-parser";
import { fetchPlaylist } from "@/lib/iptv-api";
import { useSalimTv } from "@/lib/salim-tv-store";
import { useState } from "react";

export default function IptvScreen() {
  const { playlists, addPlaylist, removePlaylist, markPlaylistLoading, markPlaylistResult, markPlaylistError, playChannel } = useSalimTv();
  const [editorOpen, setEditorOpen] = useState(false);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const loadPlaylist = async (id: string, playlistUrl: string) => {
    setBusyId(id);
    markPlaylistLoading(id);
    try {
      const response = await fetchPlaylist(playlistUrl);
      const parsed = parseM3U(response.content);
      markPlaylistResult(id, parsed.channels, parsed.warnings, response.fetchedAt);
      setMessage(`تم جلب ${parsed.channels.length} قناة${parsed.warnings.length ? ` مع ${parsed.warnings.length} تحذير` : ""}.`);
    } catch (error) {
      const reason = error instanceof Error ? error.message : "تعذر جلب القائمة";
      markPlaylistError(id, reason);
      setMessage(reason);
    } finally {
      setBusyId(null);
    }
  };
  const savePlaylist = () => {
    if (!isPlaylistUrl(url)) { setMessage("أدخل رابطًا يبدأ بـ http:// أو https://"); return; }
    const trimmedUrl = url.trim();
    const id = addPlaylist(name || "قائمة IPTV", trimmedUrl);
    setName(""); setUrl(""); setMessage("تم حفظ القائمة، جارٍ جلب القنوات…"); setEditorOpen(false);
    void loadPlaylist(id, trimmedUrl);
  };
  return (
    <SalimShell title="IPTV" eyebrow="مركز القنوات">
      <View style={styles.infoCard}>
        <View style={styles.infoIcon}><MaterialIcons name="live-tv" size={30} color={salimColors.accent} /></View>
        <View style={styles.infoCopy}>
          <Text style={styles.infoTitle}>قنواتك، بإعدادك أنت</Text>
          <Text style={styles.infoText}>أضف قائمة M3U أو M3U8 من هنا. تُجلب عبر خادم آمن وتُحلّل محليًا، بلا قوائم خارجية مضمّنة أو بيانات اعتماد مخفية.</Text>
        </View>
        <View style={styles.readyPill}><Text style={styles.readyText}>جاهز للإضافة</Text></View>
      </View>

      <SectionHeading title="معاينة الواجهة" subtitle="بيانات محلية للتجربة فقط — ليست بثًا حقيقيًا" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {previewChannels.map((item) => <MediaCard key={item.id} {...item} badge="معاينة" />)}
      </ScrollView>

      <View style={styles.emptyCard}>
        <View style={styles.emptyIcon}><MaterialIcons name="playlist-add" size={28} color="#6F8A99" /></View>
        <View style={styles.emptyCopy}>
          <Text style={styles.emptyTitle}>{playlists.length > 0 ? "أضف قائمة أخرى" : "لم تتم إضافة قائمة بعد"}</Text>
          <Text style={styles.emptyText}>{playlists.length > 0 ? "يمكنك حفظ أكثر من مصدر وإعادة جلب أي قائمة عند الحاجة." : "أضف رابط قائمة تملكه، ثم سنجلب القنوات ونوضح حالات الشبكة والأخطاء."}</Text>
        </View>
        <Pressable onPress={() => setEditorOpen((open) => !open)} style={styles.emptyActionButton}><Text style={styles.emptyAction}>{editorOpen ? "إغلاق" : "إضافة قائمة"}</Text></Pressable>
      </View>
      {editorOpen ? <View style={styles.editor}>
        <Text style={styles.editorTitle}>إضافة قائمة تملكها</Text>
        <TextInput value={name} onChangeText={setName} placeholder="اسم القائمة (اختياري)" placeholderTextColor="#6D8795" style={styles.input} textAlign="right" />
        <TextInput value={url} onChangeText={setUrl} placeholder="https://example.com/playlist.m3u" placeholderTextColor="#6D8795" style={styles.input} textAlign="right" autoCapitalize="none" keyboardType="url" />
        {message ? <Text style={styles.message}>{message}</Text> : null}
        <Pressable onPress={savePlaylist} style={styles.saveButton}><Text style={styles.saveText}>حفظ القائمة</Text></Pressable>
      </View> : null}
      {playlists.filter((playlist) => playlist.channels?.length).map((playlist) => <View key={`channels-${playlist.id}`} style={styles.loaded}><SectionHeading title={playlist.name} subtitle={`${playlist.channelCount} قناة محملة — اختر قناة للانتقال إلى المشغل`} /><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>{playlist.channels?.slice(0, 30).map((channel) => <Pressable key={channel.id} onPress={() => { playChannel(channel); router.push("/player" as never); }} style={styles.channelCard}><View style={styles.channelIcon}><MaterialIcons name="live-tv" size={24} color={salimColors.accent} /></View><Text style={styles.channelName} numberOfLines={2}>{channel.name}</Text><Text style={styles.channelGroup} numberOfLines={1}>{channel.groupTitle || "IPTV"}</Text><Text style={styles.channelAction}>تشغيل</Text></Pressable>)}</ScrollView></View>)}
      {playlists.length > 0 ? <View style={styles.saved}><SectionHeading title="قوائمك المحفوظة" subtitle="تحفظ محليًا على هذا الجهاز" />{playlists.map((playlist) => <View key={playlist.id} style={styles.playlist}><MaterialIcons name="playlist-play" size={23} color={salimColors.accent} /><View style={styles.playlistCopy}><Text style={styles.playlistName}>{playlist.name}</Text><Text style={styles.playlistUrl} numberOfLines={1}>{playlist.url}</Text><Text style={[styles.playlistStatus, playlist.status === "error" && styles.playlistError]}>{playlist.status === "loading" ? "جارٍ الجلب…" : playlist.status === "ready" ? `${playlist.channelCount} قناة${playlist.warnings.length ? ` • ${playlist.warnings.length} تحذير` : ""}` : playlist.status === "error" ? playlist.error : "لم تُجلب بعد"}</Text></View><Pressable disabled={busyId !== null} onPress={() => void loadPlaylist(playlist.id, playlist.url)} style={styles.refreshButton}><MaterialIcons name={busyId === playlist.id ? "hourglass-top" : "sync"} size={20} color={salimColors.accent} /></Pressable><Pressable onPress={() => removePlaylist(playlist.id)}><MaterialIcons name="delete-outline" size={21} color="#B87984" /></Pressable></View>)}</View> : null}
    </SalimShell>
  );
}

const styles = StyleSheet.create({
  infoCard: { minHeight: 132, borderRadius: 22, backgroundColor: "#102B3A", borderWidth: 1, borderColor: "#1F4A5A", padding: 20, flexDirection: "row-reverse", alignItems: "center", marginBottom: 26, gap: 16 },
  infoIcon: { width: 64, height: 64, borderRadius: 20, alignItems: "center", justifyContent: "center", backgroundColor: "#183E48" },
  infoCopy: { flex: 1 },
  infoTitle: { color: salimColors.text, fontSize: 18, fontWeight: "900", textAlign: "right" },
  infoText: { color: "#B1C4CE", fontSize: 12, lineHeight: 19, textAlign: "right", marginTop: 6 },
  readyPill: { alignSelf: "flex-start", paddingHorizontal: 9, paddingVertical: 6, borderRadius: 9, backgroundColor: "#43E6D019", borderWidth: 1, borderColor: "#43E6D050" },
  readyText: { color: salimColors.accent, fontSize: 10, fontWeight: "800" },
  row: { flexDirection: "row", paddingBottom: 24, paddingRight: 3 },
  emptyCard: { minHeight: 126, padding: 20, borderRadius: 20, borderWidth: 1, borderColor: salimColors.border, backgroundColor: salimColors.panel, flexDirection: "row-reverse", alignItems: "center", gap: 15 },
  emptyIcon: { width: 54, height: 54, borderRadius: 17, backgroundColor: "#152E3C", alignItems: "center", justifyContent: "center" },
  emptyCopy: { flex: 1 },
  emptyTitle: { color: salimColors.text, fontSize: 16, fontWeight: "800", textAlign: "right" },
  emptyText: { color: salimColors.muted, fontSize: 12, lineHeight: 19, textAlign: "right", marginTop: 5 },
  emptyAction: { color: salimColors.accent, fontSize: 12, fontWeight: "800" },
  emptyActionButton: { borderWidth: 1, borderColor: "#3B6273", borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9 },
  editor: { marginTop: 18, padding: 18, borderRadius: 18, backgroundColor: salimColors.panel, borderWidth: 1, borderColor: salimColors.border, gap: 10 },
  editorTitle: { color: salimColors.text, fontSize: 16, fontWeight: "800", textAlign: "right" },
  input: { height: 46, borderRadius: 11, borderWidth: 1, borderColor: "#315466", color: salimColors.text, paddingHorizontal: 12, fontSize: 13, backgroundColor: "#0A1924" },
  message: { color: "#F4B66A", fontSize: 11, textAlign: "right" },
  saveButton: { alignSelf: "flex-start", backgroundColor: salimColors.accent, borderRadius: 10, paddingHorizontal: 15, paddingVertical: 10 },
  saveText: { color: "#07131D", fontSize: 12, fontWeight: "900" },
  saved: { marginTop: 26 },
  playlist: { flexDirection: "row-reverse", alignItems: "center", gap: 11, padding: 13, borderRadius: 14, backgroundColor: salimColors.panel, borderWidth: 1, borderColor: salimColors.border, marginBottom: 8 },
  playlistCopy: { flex: 1 },
  playlistName: { color: salimColors.text, fontSize: 13, fontWeight: "800", textAlign: "right" },
  playlistUrl: { color: salimColors.muted, fontSize: 10, textAlign: "right", marginTop: 3 },
  playlistStatus: { color: salimColors.accent, fontSize: 10, textAlign: "right", marginTop: 5 },
  playlistError: { color: "#E89A9A" },
  refreshButton: { padding: 4 },
  loaded: { marginTop: 22 },
  channelCard: { width: 150, minHeight: 148, marginRight: 12, padding: 13, borderRadius: 16, backgroundColor: "#102B3A", borderWidth: 1, borderColor: "#285365" },
  channelIcon: { width: 48, height: 48, borderRadius: 15, alignItems: "center", justifyContent: "center", backgroundColor: "#174652", marginBottom: 10 },
  channelName: { color: salimColors.text, fontSize: 13, fontWeight: "800", textAlign: "right" },
  channelGroup: { color: salimColors.muted, fontSize: 10, textAlign: "right", marginTop: 4 },
  channelAction: { color: salimColors.accent, fontSize: 10, fontWeight: "800", marginTop: 10, textAlign: "right" },
});

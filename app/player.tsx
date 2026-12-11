import { VideoView, useVideoPlayer } from "expo-video";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { salimColors } from "@/components/salim-tv/SalimShell";
import { useSalimTv } from "@/lib/salim-tv-store";
import type { ParsedChannel } from "@/lib/iptv-parser";

export default function PlayerScreen() {
  const { currentChannel } = useSalimTv();
  if (!currentChannel) {
    return <View style={styles.empty}><Text style={styles.emptyTitle}>لم يتم اختيار قناة</Text><Pressable onPress={() => router.back()} style={styles.backButton}><Text style={styles.backText}>العودة إلى IPTV</Text></Pressable></View>;
  }
  return <ChannelPlayer channel={currentChannel} />;
}

function ChannelPlayer({ channel }: { channel: ParsedChannel }) {
  const player = useVideoPlayer(channel.streamUrl, (instance) => {
    instance.play();
  });
  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}><Text style={styles.backText}>رجوع</Text></Pressable>
        <View style={styles.heading}><Text style={styles.title}>{channel.name}</Text><Text style={styles.subtitle}>{channel.groupTitle || "قناة IPTV"}</Text></View>
      </View>
      <VideoView player={player} style={styles.video} nativeControls contentFit="contain" allowsPictureInPicture playsInline />
      <Text style={styles.note}>إذا لم يبدأ البث، تحقق من صلاحية الرابط أو أعد جلب القائمة من شاشة IPTV.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: salimColors.background, padding: 24, gap: 18 },
  header: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between" },
  heading: { alignItems: "flex-end", flex: 1 },
  title: { color: salimColors.text, fontSize: 22, fontWeight: "900", textAlign: "right" },
  subtitle: { color: salimColors.muted, fontSize: 12, marginTop: 4, textAlign: "right" },
  backButton: { paddingHorizontal: 15, paddingVertical: 10, borderRadius: 12, borderWidth: 1, borderColor: salimColors.border, backgroundColor: salimColors.panel },
  backText: { color: salimColors.accent, fontSize: 12, fontWeight: "800" },
  video: { flex: 1, minHeight: 260, backgroundColor: "#000", borderRadius: 18, overflow: "hidden" },
  note: { color: salimColors.muted, fontSize: 12, textAlign: "right" },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", gap: 18, backgroundColor: salimColors.background },
  emptyTitle: { color: salimColors.text, fontSize: 20, fontWeight: "800" },
});

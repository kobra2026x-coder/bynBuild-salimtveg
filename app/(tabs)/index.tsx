import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";

import { MediaCard, SalimShell, SectionHeading, salimColors } from "@/components/salim-tv/SalimShell";
import { DeviceModeSelector } from "@/components/salim-tv/DeviceModeSelector";
import { previewApps, previewChannels, previewPortals } from "@/lib/salim-tv-data";
import { useSalimTv } from "@/lib/salim-tv-store";

export default function HomeScreen() {
  const { activeProfile, settings, updateSettings } = useSalimTv();
  const compactViewport = useWindowDimensions().width < 700;
  const compact = compactViewport || settings.deviceMode === "mobile";
  return (
    <SalimShell title="مساحتك على الشاشة" eyebrow={`مساء الخير، ${activeProfile.name}`}>
      <View style={[styles.hero, compact && styles.heroCompact]}>
        <View style={styles.heroCopy}>
          <Text style={styles.heroKicker}>سليم تي في • تجربة هادئة</Text>
          <Text style={styles.heroTitle}>كل ما تحب، في مكان واحد.</Text>
          <Text style={styles.heroText}>ابدأ من تطبيقاتك، تابع قنواتك، واترك التفاصيل لنا.</Text>
          <View style={styles.heroMeta}>
            <View style={styles.metaItem}><MaterialIcons name="schedule" size={16} color={salimColors.accent} /><Text style={styles.metaText}>20:45</Text></View>
            <View style={styles.metaDivider} />
            <View style={styles.metaItem}><MaterialIcons name="wifi" size={16} color={salimColors.accent} /><Text style={styles.metaText}>الشبكة مستقرة</Text></View>
          </View>
        </View>
        <View style={[styles.heroOrb, compact && styles.heroOrbCompact]}><MaterialIcons name="live-tv" size={compact ? 36 : 58} color={salimColors.accent} /><View style={styles.orbRing} /></View>
      </View>

      {settings.deviceMode === "mobile" ? <View style={[styles.quickDock, settings.dockSide === "right" && styles.quickDockRight]}><Text style={styles.dockLabel}>الوصول السريع</Text><View style={styles.dockItems}><QuickAction icon="live-tv" title="IPTV" onPress={() => router.push("/iptv" as never)} /><QuickAction icon="search" title="بحث" onPress={() => router.push("/search" as never)} /><QuickAction icon="settings" title="إعدادات" onPress={() => router.push("/settings" as never)} /></View></View> : null}

      <SectionHeading title="تطبيقاتك" subtitle="الوصول السريع لما تستخدمه يوميًا" action="ترتيب التطبيقات" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {previewApps.map((item) => <MediaCard key={item.id} {...item} onPress={() => item.id === "settings" ? router.push("/settings" as never) : undefined} />)}
      </ScrollView>

      {settings.showLiveRow ? <>
        <SectionHeading title="على الهواء الآن" subtitle="معاينات محلية — أضف قوائمك من IPTV" action="عرض الكل" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
          {previewChannels.map((item) => <MediaCard key={item.id} {...item} badge="مباشر" onPress={() => router.push("/iptv" as never)} />)}
        </ScrollView>
      </> : null}

      <SectionHeading title="استكشف" subtitle="مساحات جاهزة لتجربتك" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {previewPortals.map((item) => <MediaCard key={item.id} {...item} onPress={() => undefined} />)}
      </ScrollView>
      <DeviceModeSelector visible={settings.deviceMode === null} onSelect={(mode) => updateSettings({ deviceMode: mode })} />
    </SalimShell>
  );
}

function QuickAction({ icon, title, onPress }: { icon: React.ComponentProps<typeof MaterialIcons>["name"]; title: string; onPress: () => void }) {
  return <Pressable onPress={onPress} style={styles.quickAction}><MaterialIcons name={icon} size={19} color={salimColors.accent} /><Text style={styles.quickActionText}>{title}</Text></Pressable>;
}

const styles = StyleSheet.create({
  hero: { minHeight: 178, borderRadius: 24, backgroundColor: "#102B3A", borderWidth: 1, borderColor: "#1F4A5A", marginBottom: 26, padding: 24, flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", overflow: "hidden" },
  heroCompact: { minHeight: 280, padding: 18, flexDirection: "column", alignItems: "stretch", justifyContent: "space-between" },
  heroCopy: { flex: 1, alignItems: "flex-end" },
  heroKicker: { color: salimColors.accent, fontSize: 12, fontWeight: "800", marginBottom: 8 },
  heroTitle: { color: salimColors.text, fontSize: 27, fontWeight: "900", textAlign: "right" },
  heroText: { color: "#B6C6D0", fontSize: 13, textAlign: "right", marginTop: 8 },
  heroMeta: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 20 },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 6 },
  metaText: { color: "#C9D6DE", fontSize: 11 },
  metaDivider: { width: 1, height: 14, backgroundColor: "#3D6170" },
  heroOrb: { width: 132, height: 132, borderRadius: 66, alignItems: "center", justifyContent: "center", backgroundColor: "#174652", marginLeft: 20 },
  heroOrbCompact: { width: 76, height: 76, borderRadius: 38, marginLeft: 0, alignSelf: "center", marginBottom: 8 },
  orbRing: { position: "absolute", width: 104, height: 104, borderRadius: 52, borderWidth: 1, borderColor: "#43E6D055" },
  row: { flexDirection: "row", paddingBottom: 24, paddingRight: 3 },
  quickDock: { borderRadius: 17, borderWidth: 1, borderColor: "#285365", backgroundColor: "#0D2735", padding: 13, marginBottom: 22 },
  quickDockRight: { borderColor: "#4A4B7A" },
  dockLabel: { color: salimColors.muted, fontSize: 11, fontWeight: "800", textAlign: "right", marginBottom: 9 },
  dockItems: { flexDirection: "row-reverse", gap: 9 },
  quickAction: { minWidth: 86, flexDirection: "row-reverse", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 10, paddingHorizontal: 9, borderRadius: 11, backgroundColor: "#143846" },
  quickActionText: { color: salimColors.text, fontSize: 11, fontWeight: "800" },
});

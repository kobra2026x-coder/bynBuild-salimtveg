import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";

import { SalimShell, salimColors } from "@/components/salim-tv/SalimShell";
import { useSalimTv } from "@/lib/salim-tv-store";

export default function SettingsScreen() {
  const { settings, updateSettings, activeProfile } = useSalimTv();
  return (
    <SalimShell title="الإعدادات" eyebrow="تجربة سليم تي في">
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileBanner}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{activeProfile.avatar}</Text></View>
          <View style={styles.profileCopy}><Text style={styles.profileTitle}>ملف {activeProfile.name}</Text><Text style={styles.profileSubtitle}>تخصيصات هذا الملف تحفظ محليًا على جهازك</Text></View>
          <Pressable onPress={() => router.push("/profile" as never)} style={({ pressed }) => [styles.outlineButton, pressed && styles.pressed]}><Text style={styles.outlineText}>تغيير</Text></Pressable>
        </View>

        <Text style={styles.groupTitle}>الشاشة الرئيسية</Text>
        <SettingRow icon="auto-awesome" title="لون التركيز" description="اللون الأساسي للبطاقات والتنقل" trailing={<View style={[styles.colorDot, { backgroundColor: settings.accent }]} />} />
        <SettingRow icon="view-carousel" title="صف القنوات المباشرة" description="إظهار القنوات والمعاينات على الرئيسية" trailing={<Switch value={settings.showLiveRow} onValueChange={(value) => updateSettings({ showLiveRow: value })} trackColor={{ false: "#294150", true: "#2A8F88" }} thumbColor={settings.showLiveRow ? salimColors.accent : "#9AAAB5"} />} />
        <SettingRow icon="dashboard" title="كثافة البطاقات" description={settings.gridDensity === "comfortable" ? "مريحة للمشاهدة من بعيد" : "مضغوطة لعرض عناصر أكثر"} trailing={<Pressable onPress={() => updateSettings({ gridDensity: settings.gridDensity === "comfortable" ? "compact" : "comfortable" })} style={styles.choice}><Text style={styles.choiceText}>{settings.gridDensity === "comfortable" ? "مريحة" : "مضغوطة"}</Text></Pressable>} />

        <Text style={styles.groupTitle}>توافق التلفاز والهاتف</Text>
        <SettingRow icon={settings.deviceMode === "mobile" ? "smartphone" : "tv"} title="وضع العرض" description="اختيار التحكم بالريموت أو اللمس" trailing={<Pressable onPress={() => updateSettings({ deviceMode: settings.deviceMode === "mobile" ? "tv" : "mobile" })} style={styles.choice}><Text style={styles.choiceText}>{settings.deviceMode === "mobile" ? "هاتف" : "تلفاز"}</Text></Pressable>} />
        <SettingRow icon="dock" title="جهة Dock السريع" description="يظهر في وضع الهاتف فقط" trailing={<Pressable onPress={() => updateSettings({ dockSide: settings.dockSide === "left" ? "right" : "left" })} style={styles.choice}><Text style={styles.choiceText}>{settings.dockSide === "left" ? "يسار" : "يمين"}</Text></Pressable>} />

        <Text style={styles.groupTitle}>الخصوصية والأمان</Text>
        <SettingRow icon="lock-outline" title="PIN والملفات" description="إدارة ملفات العائلة وحمايتها برمز" trailing={<MaterialIcons name="chevron-left" size={22} color="#76909E" />} onPress={() => router.push("/profile" as never)} />
        <SettingRow icon="playlist-add" title="قوائم IPTV وEPG" description="إضافة القوائم التي تملكها من مصدر موثوق" trailing={<MaterialIcons name="chevron-left" size={22} color="#76909E" />} onPress={() => router.push("/iptv" as never)} />

        <View style={styles.note}><MaterialIcons name="verified-user" size={20} color={salimColors.accent} /><Text style={styles.noteText}>سليم تي في لا يضع قوائم أو كلمات مرور داخل التطبيق. أنت تتحكم في المصادر التي تضيفها.</Text></View>
      </ScrollView>
    </SalimShell>
  );
}

function SettingRow({ icon, title, description, trailing, onPress }: { icon: React.ComponentProps<typeof MaterialIcons>["name"]; title: string; description: string; trailing: React.ReactNode; onPress?: () => void }) {
  return <Pressable onPress={onPress} style={({ pressed }) => [styles.settingRow, pressed && styles.pressed]}><View style={styles.settingIcon}><MaterialIcons name={icon} size={21} color={salimColors.accent} /></View><View style={styles.settingCopy}><Text style={styles.settingTitle}>{title}</Text><Text style={styles.settingDescription}>{description}</Text></View>{trailing}</Pressable>;
}

const styles = StyleSheet.create({
  content: { paddingBottom: 32 },
  profileBanner: { flexDirection: "row-reverse", alignItems: "center", gap: 13, padding: 18, backgroundColor: salimColors.panel, borderWidth: 1, borderColor: salimColors.border, borderRadius: 20, marginBottom: 26 },
  avatar: { width: 52, height: 52, borderRadius: 18, backgroundColor: "#F2B86B", alignItems: "center", justifyContent: "center" },
  avatarText: { color: "#17232C", fontSize: 23, fontWeight: "900" },
  profileCopy: { flex: 1 },
  profileTitle: { color: salimColors.text, fontSize: 16, fontWeight: "800", textAlign: "right" },
  profileSubtitle: { color: salimColors.muted, fontSize: 11, textAlign: "right", marginTop: 4 },
  outlineButton: { borderWidth: 1, borderColor: "#3B6273", paddingVertical: 8, paddingHorizontal: 13, borderRadius: 11 },
  outlineText: { color: salimColors.accent, fontSize: 12, fontWeight: "800" },
  groupTitle: { color: "#6F8C9C", fontSize: 12, fontWeight: "800", textAlign: "right", marginBottom: 9, marginTop: 4 },
  settingRow: { minHeight: 70, flexDirection: "row-reverse", alignItems: "center", gap: 13, paddingHorizontal: 15, borderRadius: 16, backgroundColor: "#0E1F2C", borderWidth: 1, borderColor: "#1C3748", marginBottom: 8 },
  settingIcon: { width: 38, height: 38, borderRadius: 12, alignItems: "center", justifyContent: "center", backgroundColor: "#143441" },
  settingCopy: { flex: 1 },
  settingTitle: { color: salimColors.text, fontSize: 14, fontWeight: "800", textAlign: "right" },
  settingDescription: { color: salimColors.muted, fontSize: 11, textAlign: "right", marginTop: 3 },
  colorDot: { width: 21, height: 21, borderRadius: 11, borderWidth: 2, borderColor: "#D6FFFA" },
  choice: { borderRadius: 9, backgroundColor: "#153746", paddingHorizontal: 10, paddingVertical: 7 },
  choiceText: { color: salimColors.accent, fontSize: 11, fontWeight: "800" },
  note: { flexDirection: "row-reverse", alignItems: "center", gap: 10, padding: 15, marginTop: 20, borderRadius: 16, backgroundColor: "#0D2A2F" },
  noteText: { flex: 1, color: "#B6D9D4", fontSize: 11, lineHeight: 18, textAlign: "right" },
  pressed: { opacity: 0.7 },
});

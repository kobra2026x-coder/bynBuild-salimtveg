import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router, usePathname } from "expo-router";
import { useState, type ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useSalimTv } from "@/lib/salim-tv-store";

const NAV_ITEMS = [
  { route: "/", label: "الرئيسية", icon: "home" as const },
  { route: "/iptv", label: "IPTV", icon: "live-tv" as const },
  { route: "/search", label: "بحث", icon: "search" as const },
  { route: "/settings", label: "إعدادات", icon: "tune" as const },
];

export function SalimShell({ children, title, eyebrow }: { children: ReactNode; title: string; eyebrow?: string }) {
  const pathname = usePathname();
  const { activeProfile } = useSalimTv();
  const compact = useWindowDimensions().width < 700;
  return (
    <View style={styles.root}>
      <View style={styles.aurora} />
      <SafeAreaView style={styles.safe}>
        <View style={[styles.topBar, compact && styles.topBarCompact]}>
          <View style={styles.brandRow}>
            <View style={styles.brandMark}><Text style={styles.brandMarkText}>س</Text></View>
            <View>
              <Text style={styles.brand}>سليم تي في</Text>
              {!compact ? <Text style={styles.brandSub}>مركز الترفيه العائلي</Text> : null}
            </View>
          </View>
          <View style={styles.topStatus}>
            <View style={styles.statusDot} />
            {!compact ? <Text style={styles.statusText}>متصل</Text> : null}
            <Pressable onPress={() => router.push("/profile" as never)} style={({ pressed }) => [styles.profileChip, pressed && styles.pressed]}>
              <View style={styles.avatar}><Text style={styles.avatarText}>{activeProfile.avatar}</Text></View>
              {!compact ? <Text style={styles.profileName}>{activeProfile.name}</Text> : null}
              <MaterialIcons name="expand-more" size={18} color="#A8B5C5" />
            </Pressable>
          </View>
        </View>
        <View style={styles.body}>
          <View style={[styles.rail, compact && styles.railCompact]}>
            {!compact ? <Text style={styles.railLabel}>المحاور</Text> : null}
            {NAV_ITEMS.map((item) => {
              const selected = item.route === "/" ? pathname === "/" : pathname.startsWith(item.route);
              return <NavButton key={item.route} {...item} selected={selected} compact={compact} />;
            })}
            <View style={styles.railSpacer} />
            {!compact ? <Text style={styles.version}>v0.1 • نواة</Text> : null}
          </View>
          <View style={[styles.content, compact && styles.contentCompact]}>
            <View style={styles.pageHeading}>
              <View>
                {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
                <Text style={styles.title}>{title}</Text>
              </View>
              {!compact ? <Text style={styles.hint}>◀ ▶ للتنقل  •  OK للاختيار</Text> : null}
            </View>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>{children}</ScrollView>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

function NavButton({ route, label, icon, selected, compact }: { route: string; label: string; icon: React.ComponentProps<typeof MaterialIcons>["name"]; selected: boolean; compact: boolean }) {
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      onPress={() => router.push(route as never)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={[styles.navButton, compact && styles.navButtonCompact, selected && styles.navButtonSelected, focused && styles.focused]}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <MaterialIcons name={icon} size={22} color={selected ? "#07131D" : "#9EADBC"} />
      <Text style={[styles.navText, selected && styles.navTextSelected]}>{label}</Text>
    </Pressable>
  );
}

export function SectionHeading({ title, subtitle, action }: { title: string; subtitle?: string; action?: string }) {
  return (
    <View style={styles.sectionHeading}>
      <View><Text style={styles.sectionTitle}>{title}</Text>{subtitle ? <Text style={styles.sectionSubtitle}>{subtitle}</Text> : null}</View>
      {action ? <Text style={styles.sectionAction}>{action}</Text> : null}
    </View>
  );
}

export function MediaCard({ title, subtitle, icon, color, badge, onPress }: { title: string; subtitle: string; icon: React.ComponentProps<typeof MaterialIcons>["name"]; color: string; badge?: string; onPress?: () => void }) {
  const [focused, setFocused] = useState(false);
  return (
    <Pressable onPress={onPress} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} style={[styles.mediaCard, focused && styles.cardFocused]}>
      <View style={[styles.cardArt, { backgroundColor: `${color}24`, borderColor: `${color}80` }]}>
        <View style={[styles.cardGlow, { backgroundColor: color }]} />
        <MaterialIcons name={icon} size={30} color={color} />
        {badge ? <View style={styles.badge}><Text style={styles.badgeText}>{badge}</Text></View> : null}
      </View>
      <Text numberOfLines={1} style={styles.cardTitle}>{title}</Text>
      <Text numberOfLines={1} style={styles.cardSubtitle}>{subtitle}</Text>
    </Pressable>
  );
}

export const salimColors = { background: "#07131D", panel: "#0E1F2C", panelAlt: "#122838", text: "#F2F7FA", muted: "#9EADBC", accent: "#43E6D0", coral: "#FF7E87", border: "#264051" };

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: salimColors.background },
  aurora: { position: "absolute", width: 520, height: 280, top: -100, right: -120, borderRadius: 260, backgroundColor: "#1C5A61", opacity: 0.3 },
  safe: { flex: 1 },
  topBar: { height: 86, paddingHorizontal: 28, flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", borderBottomWidth: 1, borderBottomColor: "#173243" },
  topBarCompact: { height: 72, paddingHorizontal: 14 },
  brandRow: { flexDirection: "row-reverse", alignItems: "center", gap: 12 },
  brandMark: { width: 40, height: 40, borderRadius: 14, backgroundColor: salimColors.accent, alignItems: "center", justifyContent: "center" },
  brandMarkText: { color: "#07131D", fontSize: 24, fontWeight: "900" },
  brand: { color: salimColors.text, fontSize: 17, fontWeight: "800", textAlign: "right" },
  brandSub: { color: salimColors.muted, fontSize: 11, textAlign: "right", marginTop: 2 },
  topStatus: { flexDirection: "row", alignItems: "center", gap: 8 },
  statusDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: salimColors.accent },
  statusText: { color: salimColors.muted, fontSize: 12 },
  profileChip: { flexDirection: "row-reverse", alignItems: "center", gap: 8, marginLeft: 18, paddingVertical: 7, paddingHorizontal: 9, borderRadius: 18, backgroundColor: "#102735", borderWidth: 1, borderColor: "#254657" },
  avatar: { width: 26, height: 26, borderRadius: 13, backgroundColor: "#F2B86B", alignItems: "center", justifyContent: "center" },
  avatarText: { color: "#17232C", fontSize: 13, fontWeight: "800" },
  profileName: { color: salimColors.text, fontSize: 12, fontWeight: "700" },
  body: { flex: 1, flexDirection: "row-reverse" },
  rail: { width: 176, paddingHorizontal: 16, paddingTop: 24, borderLeftWidth: 1, borderLeftColor: "#173243" },
  railCompact: { width: 68, paddingHorizontal: 8, paddingTop: 18 },
  railLabel: { color: "#5D7585", fontSize: 11, textAlign: "right", marginBottom: 16, paddingRight: 10 },
  navButton: { minHeight: 48, borderRadius: 14, paddingHorizontal: 12, marginBottom: 8, flexDirection: "row-reverse", alignItems: "center", gap: 10 },
  navButtonCompact: { width: 52, paddingHorizontal: 0, justifyContent: "center" },
  navButtonSelected: { backgroundColor: salimColors.accent },
  navText: { color: "#9EADBC", fontSize: 13, fontWeight: "700", flex: 1, textAlign: "right" },
  navTextSelected: { color: "#07131D" },
  focused: { borderWidth: 2, borderColor: "#FFFFFF" },
  railSpacer: { flex: 1 },
  version: { color: "#587182", fontSize: 10, textAlign: "center", paddingBottom: 18 },
  content: { flex: 1, paddingHorizontal: 28, paddingTop: 25 },
  contentCompact: { paddingHorizontal: 14, paddingTop: 18 },
  pageHeading: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 24 },
  eyebrow: { color: salimColors.accent, fontSize: 12, fontWeight: "800", textAlign: "right", marginBottom: 5 },
  title: { color: salimColors.text, fontSize: 30, fontWeight: "900", textAlign: "right" },
  hint: { color: "#607B8C", fontSize: 11, paddingBottom: 4 },
  scrollContent: { paddingBottom: 34 },
  sectionHeading: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", marginBottom: 13, marginTop: 5 },
  sectionTitle: { color: salimColors.text, fontSize: 18, fontWeight: "800", textAlign: "right" },
  sectionSubtitle: { color: salimColors.muted, fontSize: 11, textAlign: "right", marginTop: 3 },
  sectionAction: { color: salimColors.accent, fontSize: 12, fontWeight: "700" },
  mediaCard: { width: 154, marginLeft: 14 },
  cardFocused: { transform: [{ scale: 1.04 }] },
  cardArt: { height: 94, borderRadius: 18, borderWidth: 1, alignItems: "center", justifyContent: "center", overflow: "hidden", marginBottom: 9 },
  cardGlow: { position: "absolute", width: 86, height: 86, borderRadius: 43, opacity: 0.1 },
  cardTitle: { color: salimColors.text, fontSize: 14, fontWeight: "800", textAlign: "right" },
  cardSubtitle: { color: salimColors.muted, fontSize: 11, textAlign: "right", marginTop: 3 },
  badge: { position: "absolute", top: 8, right: 8, backgroundColor: salimColors.coral, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8 },
  badgeText: { color: "#261116", fontSize: 9, fontWeight: "900" },
  pressed: { opacity: 0.75 },
});

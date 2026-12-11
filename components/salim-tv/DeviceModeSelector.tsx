import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

import { salimColors } from "@/components/salim-tv/SalimShell";
import type { SalimSettings } from "@/lib/salim-tv-data";

export function DeviceModeSelector({ visible, onSelect }: { visible: boolean; onSelect: (mode: NonNullable<SalimSettings["deviceMode"]>) => void }) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <View style={styles.icon}><MaterialIcons name="devices" size={30} color={salimColors.accent} /></View>
          <Text style={styles.title}>اختر طريقة العرض</Text>
          <Text style={styles.subtitle}>يمكنك تغييرها لاحقًا من الإعدادات</Text>
          <View style={styles.options}>
            <ModeOption icon="tv" title="وضع التلفاز" description="ريموت وD-pad وبطاقات كبيرة" onPress={() => onSelect("tv")} />
            <ModeOption icon="smartphone" title="وضع الهاتف" description="لمس وDock سريع وتخطيط مضغوط" onPress={() => onSelect("mobile")} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

function ModeOption({ icon, title, description, onPress }: { icon: React.ComponentProps<typeof MaterialIcons>["name"]; title: string; description: string; onPress: () => void }) {
  return <Pressable onPress={onPress} style={({ pressed }) => [styles.option, pressed && styles.pressed]}><View style={styles.optionIcon}><MaterialIcons name={icon} size={23} color={salimColors.accent} /></View><View style={styles.optionCopy}><Text style={styles.optionTitle}>{title}</Text><Text style={styles.optionDescription}>{description}</Text></View><MaterialIcons name="chevron-left" size={22} color="#718A98" /></Pressable>;
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, alignItems: "center", justifyContent: "center", padding: 22, backgroundColor: "#031019D9" },
  card: { width: "100%", maxWidth: 560, padding: 24, borderRadius: 25, borderWidth: 1, borderColor: "#286170", backgroundColor: "#0C2432", alignItems: "center" },
  icon: { width: 62, height: 62, borderRadius: 20, alignItems: "center", justifyContent: "center", backgroundColor: "#174652", marginBottom: 14 },
  title: { color: salimColors.text, fontSize: 23, fontWeight: "900", textAlign: "center" },
  subtitle: { color: salimColors.muted, fontSize: 12, marginTop: 6, textAlign: "center" },
  options: { width: "100%", gap: 10, marginTop: 22 },
  option: { minHeight: 74, padding: 13, borderRadius: 15, borderWidth: 1, borderColor: salimColors.border, backgroundColor: "#102B3A", flexDirection: "row-reverse", alignItems: "center", gap: 12 },
  optionIcon: { width: 42, height: 42, borderRadius: 13, alignItems: "center", justifyContent: "center", backgroundColor: "#174652" },
  optionCopy: { flex: 1, alignItems: "flex-end" },
  optionTitle: { color: salimColors.text, fontSize: 14, fontWeight: "900", textAlign: "right" },
  optionDescription: { color: salimColors.muted, fontSize: 11, marginTop: 4, textAlign: "right" },
  pressed: { opacity: 0.72, borderColor: salimColors.accent },
});

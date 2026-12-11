import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { salimColors } from "@/components/salim-tv/SalimShell";
import { useSalimTv } from "@/lib/salim-tv-store";

export default function ProfileScreen() {
  const { profiles, activeProfile, setActiveProfile, addProfile } = useSalimTv();
  const [name, setName] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  return <View style={styles.root}>
    <View style={styles.header}><Pressable onPress={() => router.back()} style={styles.back}><MaterialIcons name="arrow-forward" size={22} color={salimColors.text} /></Pressable><Text style={styles.title}>الملفات الشخصية</Text><View style={{ width: 42 }} /></View>
    <View style={styles.body}><Text style={styles.subtitle}>اختر مساحة المشاهدة الخاصة بك</Text><View style={styles.grid}>{profiles.map((profile) => <Pressable key={profile.id} onPress={() => { setActiveProfile(profile.id); router.back(); }} style={[styles.profileCard, profile.id === activeProfile.id && styles.activeCard]}><View style={styles.avatar}><Text style={styles.avatarText}>{profile.avatar}</Text></View><Text style={styles.profileName}>{profile.name}</Text>{profile.id === activeProfile.id ? <View style={styles.activePill}><Text style={styles.activeText}>نشط</Text></View> : null}{profile.pinEnabled ? <MaterialIcons name="lock" size={15} color="#9EB5C2" style={styles.lock} /> : null}</Pressable>)}</View>
      {showAdd ? <View style={styles.addBox}><Text style={styles.addTitle}>ملف جديد</Text><TextInput value={name} onChangeText={setName} placeholder="اسم الملف" placeholderTextColor="#6D8795" autoFocus style={styles.input} textAlign="right" /><View style={styles.actions}><Pressable onPress={() => { addProfile(name); setName(""); setShowAdd(false); }} style={styles.primary}><Text style={styles.primaryText}>حفظ الملف</Text></Pressable><Pressable onPress={() => setShowAdd(false)}><Text style={styles.cancel}>إلغاء</Text></Pressable></View></View> : <Pressable onPress={() => setShowAdd(true)} style={styles.addButton}><MaterialIcons name="add" size={22} color={salimColors.accent} /><Text style={styles.addText}>إضافة ملف عائلي</Text></Pressable>}
    </View>
  </View>;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: salimColors.background },
  header: { height: 84, paddingHorizontal: 28, flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderBottomWidth: 1, borderBottomColor: "#173243" },
  back: { width: 42, height: 42, borderRadius: 14, alignItems: "center", justifyContent: "center", backgroundColor: salimColors.panel },
  title: { color: salimColors.text, fontSize: 23, fontWeight: "900" },
  body: { padding: 30 },
  subtitle: { color: salimColors.muted, fontSize: 14, textAlign: "right", marginBottom: 22 },
  grid: { flexDirection: "row-reverse", flexWrap: "wrap", gap: 14 },
  profileCard: { width: 148, minHeight: 150, borderRadius: 20, backgroundColor: salimColors.panel, borderWidth: 1, borderColor: salimColors.border, alignItems: "center", justifyContent: "center", position: "relative" },
  activeCard: { borderColor: salimColors.accent, backgroundColor: "#12323C" },
  avatar: { width: 62, height: 62, borderRadius: 21, backgroundColor: "#F2B86B", alignItems: "center", justifyContent: "center", marginBottom: 12 },
  avatarText: { color: "#17232C", fontSize: 28, fontWeight: "900" },
  profileName: { color: salimColors.text, fontSize: 15, fontWeight: "800" },
  activePill: { marginTop: 9, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 7, backgroundColor: salimColors.accent },
  activeText: { color: "#07131D", fontSize: 10, fontWeight: "900" },
  lock: { position: "absolute", top: 12, right: 12 },
  addButton: { minHeight: 58, marginTop: 22, borderRadius: 16, borderWidth: 1, borderStyle: "dashed", borderColor: "#315466", alignItems: "center", justifyContent: "center", flexDirection: "row-reverse", gap: 8 },
  addText: { color: salimColors.accent, fontSize: 14, fontWeight: "800" },
  addBox: { marginTop: 22, padding: 18, borderRadius: 18, backgroundColor: salimColors.panel, borderWidth: 1, borderColor: salimColors.border },
  addTitle: { color: salimColors.text, fontSize: 16, fontWeight: "800", textAlign: "right", marginBottom: 12 },
  input: { height: 48, borderRadius: 12, borderWidth: 1, borderColor: "#315466", color: salimColors.text, paddingHorizontal: 13, fontSize: 15, backgroundColor: "#0A1924" },
  actions: { flexDirection: "row-reverse", alignItems: "center", gap: 20, marginTop: 15 },
  primary: { backgroundColor: salimColors.accent, borderRadius: 11, paddingHorizontal: 15, paddingVertical: 10 },
  primaryText: { color: "#07131D", fontSize: 12, fontWeight: "900" },
  cancel: { color: salimColors.muted, fontSize: 12, fontWeight: "700" },
});

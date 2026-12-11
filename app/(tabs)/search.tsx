import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { MediaCard, SalimShell, salimColors } from "@/components/salim-tv/SalimShell";
import { searchMedia } from "@/lib/salim-tv-data";

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchMedia(query), [query]);
  return (
    <SalimShell title="بحث" eyebrow="ابحث في مساحتك">
      <View style={styles.searchBox}><MaterialIcons name="search" size={24} color={salimColors.accent} /><TextInput value={query} onChangeText={setQuery} autoFocus placeholder="ابحث عن تطبيق أو قناة..." placeholderTextColor="#718897" style={styles.input} textAlign="right" /></View>
      {!query.trim() ? <View style={styles.empty}><MaterialIcons name="manage-search" size={42} color="#486675" /><Text style={styles.emptyTitle}>ابدأ بكلمة قصيرة</Text><Text style={styles.emptyText}>ابحث في العناصر المتاحة داخل سليم تي في.</Text></View> : results.length === 0 ? <View style={styles.empty}><MaterialIcons name="search-off" size={42} color="#486675" /><Text style={styles.emptyTitle}>لا توجد نتائج</Text><Text style={styles.emptyText}>جرّب اسمًا مختلفًا أو افتح إعدادات IPTV لإضافة قائمتك.</Text></View> : <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>{results.map((item) => <MediaCard key={item.id} {...item} />)}</ScrollView>}
    </SalimShell>
  );
}

const styles = StyleSheet.create({
  searchBox: { height: 58, flexDirection: "row-reverse", alignItems: "center", gap: 12, paddingHorizontal: 16, borderRadius: 16, backgroundColor: salimColors.panel, borderWidth: 1, borderColor: "#315466", marginBottom: 30 },
  input: { flex: 1, color: salimColors.text, fontSize: 16, paddingVertical: 0 },
  empty: { minHeight: 220, alignItems: "center", justifyContent: "center", borderRadius: 20, borderWidth: 1, borderColor: salimColors.border, backgroundColor: "#0B1B27" },
  emptyTitle: { color: salimColors.text, fontSize: 17, fontWeight: "800", marginTop: 12 },
  emptyText: { color: salimColors.muted, fontSize: 12, marginTop: 7 },
  row: { flexDirection: "row", paddingBottom: 24, paddingRight: 3 },
});

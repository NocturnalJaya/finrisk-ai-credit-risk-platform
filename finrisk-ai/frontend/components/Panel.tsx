import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/theme";

export function Panel({ title, hint, children, style }: { title: string; hint?: string; children: ReactNode; style?: any }) {
  return (
    <View style={[styles.panel, style]}>
      <View style={styles.heading}>
        <Text style={styles.title}>{title}</Text>
        {hint ? <Text style={styles.hint}>{hint}</Text> : null}
      </View>
      {children}
    </View>
  );
}
export function MetricCard({ label, value, detail, accent = colors.cyan }: { label: string; value: string; detail: string; accent?: string }) {
  return (
    <View style={styles.metric}>
      <View style={[styles.metricLine, { backgroundColor: accent }]} />
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricDetail}>{detail}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  panel: { backgroundColor: colors.panel, borderWidth: 1, borderColor: colors.border, borderRadius: 15, padding: 20, marginBottom: 18 },
  heading: { marginBottom: 18 },
  title: { color: colors.text, fontSize: 14, fontWeight: "700" },
  hint: { color: colors.muted, fontSize: 11, marginTop: 5 },
  metric: { flex: 1, minWidth: 160, backgroundColor: colors.panel, borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 18, overflow: "hidden" },
  metricLine: { width: 28, height: 3, borderRadius: 3, marginBottom: 14 },
  metricLabel: { color: colors.muted, fontSize: 11, fontWeight: "600" },
  metricValue: { color: colors.text, fontSize: 27, fontWeight: "800", marginTop: 8 },
  metricDetail: { color: "#6F879E", fontSize: 10, marginTop: 5 },
});

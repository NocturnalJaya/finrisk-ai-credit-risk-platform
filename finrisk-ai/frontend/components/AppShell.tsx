import { ReactNode } from "react";
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { Bell, CircleUserRound } from "lucide-react-native";
import Sidebar from "./Sidebar";
import { colors } from "../constants/theme";

export default function AppShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  const { width } = useWindowDimensions();
  const wide = width >= 900;
  return (
    <View style={styles.root}>
      {wide && <Sidebar />}
      <View style={styles.main}>
        <View style={styles.topbar}>
          <View>
            {!wide && <Text style={styles.mobileBrand}>FINRISK AI</Text>}
            <Text style={styles.topTitle}>{title}</Text>
          </View>
          <View style={styles.topRight}>
            <Bell size={18} color={colors.muted} />
            <View style={styles.avatar}><CircleUserRound size={18} color={colors.cyan} /></View>
            {wide && <Text style={styles.user}>Analyst Workspace</Text>}
          </View>
        </View>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.subtitle}>{subtitle}</Text>
          {children}
          <Text style={styles.footer}>FINRISK AI · Academic prototype · Not for real credit decisions</Text>
        </ScrollView>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, minHeight: "100vh" as any, backgroundColor: colors.bg, flexDirection: "row" },
  main: { flex: 1, minWidth: 0 },
  topbar: { height: 76, borderBottomWidth: 1, borderBottomColor: colors.border, paddingHorizontal: 30, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  topTitle: { color: colors.text, fontSize: 17, fontWeight: "700" },
  mobileBrand: { color: colors.cyan, fontSize: 9, letterSpacing: 2, marginBottom: 3, fontWeight: "800" },
  topRight: { flexDirection: "row", alignItems: "center", gap: 14 },
  avatar: { width: 34, height: 34, borderRadius: 18, backgroundColor: "#12324A", alignItems: "center", justifyContent: "center" },
  user: { color: colors.muted, fontSize: 12 },
  content: { padding: 30, maxWidth: 1440, width: "100%" as any, alignSelf: "center", flexGrow: 1 },
  subtitle: { color: colors.muted, fontSize: 13, marginBottom: 25, lineHeight: 20 },
  footer: { color: "#536A80", fontSize: 10, marginTop: 34, paddingBottom: 20 },
});

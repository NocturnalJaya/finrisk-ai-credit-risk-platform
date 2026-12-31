import { Href, Link, usePathname } from "expo-router";
import { Activity, BrainCircuit, BarChart3, CircleHelp, Gauge, Layers3, ShieldCheck } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/theme";


const links: { label: string; href: Href; icon: any }[] = [
  { label: "Overview", href: "/(dashboard)", icon: Gauge },
  { label: "Risk Prediction", href: "/(dashboard)/prediction", icon: Activity },
  { label: "Model Comparison", href: "/(dashboard)/comparison", icon: BarChart3 },
  { label: "Explainable AI", href: "/(dashboard)/explainability", icon: BrainCircuit },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <View style={styles.sidebar}>
      <View style={styles.brand}>
        <View style={styles.logo}><ShieldCheck size={22} color={colors.cyan} /></View>
        <View>
          <Text style={styles.brandName}>FinRisk <Text style={{ color: colors.cyan }}>AI</Text></Text>
          <Text style={styles.brandCaption}>CREDIT INTELLIGENCE</Text>
        </View>
      </View>
      <Text style={styles.section}>WORKSPACE</Text>
      {links.map(({ label, href, icon: Icon }) => {
        const active = pathname === href || (label === "Overview" && pathname === "/");
        return (
          <Link key={label} href={href} asChild>
            <Pressable
              style={StyleSheet.flatten([
                styles.link,
                active && styles.active,
              ])}
            >
              <Icon size={18} color={active ? colors.cyan : colors.muted} />
              <Text style={[styles.linkText, active && styles.activeText]}>{label}</Text>
              {active && <View style={styles.activeMark} />}
            </Pressable>
          </Link>
        );
      })}
      <View style={styles.bottom}>
        <View style={styles.statusDot} />
        <Text style={styles.statusText}>API integration ready</Text>
        <Text style={styles.version}>FINRISK AI · ACADEMIC PROTOTYPE</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: { width: 246, backgroundColor: "#091625", borderRightWidth: 1, borderRightColor: colors.border, padding: 22, minHeight: "100%" as any },
  brand: { flexDirection: "row", alignItems: "center", gap: 11, marginBottom: 42 },
  logo: { width: 42, height: 42, borderRadius: 13, backgroundColor: "#12324A", alignItems: "center", justifyContent: "center" },
  brandName: { color: colors.text, fontSize: 19, fontWeight: "800" },
  brandCaption: { color: colors.muted, fontSize: 8, letterSpacing: 1.5, marginTop: 3 },
  section: { color: "#60758B", fontSize: 10, fontWeight: "700", letterSpacing: 1.5, marginBottom: 12, marginLeft: 8 },
  link: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 13, paddingHorizontal: 12, borderRadius: 10, marginBottom: 5, position: "relative" },
  active: { backgroundColor: "#102B42" },
  linkText: { color: colors.muted, fontSize: 13, fontWeight: "600" },
  activeText: { color: colors.text },
  activeMark: { position: "absolute", right: 0, width: 3, height: 22, borderRadius: 3, backgroundColor: colors.cyan },
  bottom: { marginTop: "auto" as any, paddingTop: 28 },
  statusDot: { width: 7, height: 7, borderRadius: 5, backgroundColor: colors.green, marginBottom: 8 },
  statusText: { color: colors.green, fontSize: 11, fontWeight: "600" },
  version: { color: "#536A80", fontSize: 8, letterSpacing: 1, marginTop: 18 },
});

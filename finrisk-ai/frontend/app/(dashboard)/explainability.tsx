import { BrainCircuit, Info } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import AppShell from "../../components/AppShell";
import { Panel } from "../../components/Panel";
import { colors } from "../../constants/theme";

const features = [
  ["PAY_0", 0.537707],
  ["LIMIT_BAL", 0.222932],
  ["BILL_AMT1", 0.144388],
  ["PAY_AMT2", 0.106660],
  ["PAY_2", 0.098853],
  ["PAY_AMT1", 0.094364],
  ["PAY_3", 0.089431],
  ["PAY_AMT3", 0.067291],
  ["PAY_6", 0.053402],
  ["PAY_4", 0.052250],
] as const;
export default function ExplainabilityScreen() {
  const max = features[0][1];
  return <AppShell title="Explainable AI" subtitle="Memahami kontribusi fitur terhadap output prediksi XGBoost menggunakan SHAP.">
    <Panel title="Global feature importance" hint="Mean absolute SHAP value · sample 1,000 test observations">
      <View style={styles.info}><BrainCircuit size={17} color={colors.cyan} /><Text style={styles.infoText}>Semakin panjang bar, semakin besar rata-rata magnitude kontribusi fitur terhadap output model.</Text></View>
      {features.map(([name, value], i) => <View style={styles.feature} key={name}>
        <View style={styles.featureHead}><Text style={styles.featureName}>{name}</Text><Text style={styles.value}>{value.toFixed(4)}</Text></View>
        <View style={styles.track}><View style={[styles.fill, { width: `${value / max * 100}%`, backgroundColor: i === 0 ? colors.cyan : colors.blue }]} /></View>
      </View>)}
    </Panel>
    <Panel title="How to read SHAP" hint="Panduan interpretasi">
      <View style={styles.readRow}><View style={[styles.swatch, { backgroundColor: colors.red }]} /><Text style={styles.readText}>Nilai SHAP positif mendorong output model ke arah prediksi default.</Text></View>
      <View style={styles.readRow}><View style={[styles.swatch, { backgroundColor: colors.blue }]} /><Text style={styles.readText}>Nilai SHAP negatif mendorong output model menjauhi prediksi default.</Text></View>
      <View style={styles.readRow}><Info size={16} color={colors.amber} /><Text style={styles.readText}>SHAP menjelaskan perilaku model, bukan membuktikan hubungan sebab-akibat.</Text></View>
    </Panel>
    <Panel title="Key observation" hint="Berdasarkan output SHAP notebook 05">
      <Text style={styles.observation}>PAY_0 menjadi fitur dengan rata-rata absolute SHAP terbesar pada sampel yang dianalisis. Ini menunjukkan status pembayaran terbaru memiliki pengaruh kuat terhadap output model dalam eksperimen ini.</Text>
      <Text style={styles.small}>Hasil global ini tidak menjelaskan keputusan setiap individu. Untuk itu, gunakan waterfall plot pada penjelasan lokal.</Text>
    </Panel>
  </AppShell>;
}
const styles = StyleSheet.create({
  info: { flexDirection: "row", gap: 9, backgroundColor: "#102B42", padding: 12, borderRadius: 9, marginBottom: 20 },
  infoText: { color: "#AFC0D0", fontSize: 10, lineHeight: 16, flex: 1 },
  feature: { marginBottom: 15 },
  featureHead: { flexDirection: "row", justifyContent: "space-between", marginBottom: 7 },
  featureName: { color: colors.text, fontSize: 11, fontWeight: "600" },
  value: { color: colors.muted, fontSize: 10, fontVariant: ["tabular-nums"] },
  track: { height: 8, borderRadius: 6, backgroundColor: "#1B3044", overflow: "hidden" },
  fill: { height: 8, borderRadius: 6 },
  readRow: { flexDirection: "row", gap: 10, alignItems: "center", marginBottom: 14 },
  swatch: { width: 10, height: 10, borderRadius: 3 },
  readText: { color: "#AFC0D0", fontSize: 11, lineHeight: 18, flex: 1 },
  observation: { color: colors.text, fontSize: 13, lineHeight: 21 },
  small: { color: colors.muted, fontSize: 10, lineHeight: 17, marginTop: 12 },
});

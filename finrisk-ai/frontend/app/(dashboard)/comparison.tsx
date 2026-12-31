import { StyleSheet, Text, View } from "react-native";
import AppShell from "../../components/AppShell";
import { Panel } from "../../components/Panel";
import { colors } from "../../constants/theme";

const metrics = [
  { name: "Accuracy", xgb: 78.18, fnn: 79.32 },
  { name: "Precision", xgb: 50.58, fnn: 53.21 },
  { name: "Recall", xgb: 59.01, fnn: 53.65 },
  { name: "F1 score", xgb: 54.47, fnn: 53.43 },
  { name: "ROC-AUC", xgb: 78.03, fnn: 77.20 },
  { name: "PR-AUC", xgb: 55.93, fnn: 54.15 },
];
export default function ComparisonScreen() {
  return <AppShell title="Model Comparison" subtitle="Perbandingan performa XGBoost dan Feedforward Neural Network pada held-out test set.">
    <Panel title="Test set metrics" hint="Angka diambil dari final_test_metrics.csv">
      <View style={styles.legend}><View style={[styles.dot, { backgroundColor: colors.blue }]} /><Text style={styles.legendText}>XGBoost</Text><View style={[styles.dot, { backgroundColor: colors.cyan }]} /><Text style={styles.legendText}>FNN</Text></View>
      {metrics.map((m) => <View key={m.name} style={styles.metric}>
        <View style={styles.metricHead}><Text style={styles.metricName}>{m.name}</Text><Text style={styles.metricValue}>{m.xgb.toFixed(2)}% / {m.fnn.toFixed(2)}%</Text></View>
        <View style={styles.barLine}><View style={[styles.bar, { width: `${m.xgb}%`, backgroundColor: colors.blue }]} /></View>
        <View style={styles.barLine}><View style={[styles.bar, { width: `${m.fnn}%`, backgroundColor: colors.cyan }]} /></View>
      </View>)}
    </Panel>
    <Panel title="Interpretation" hint="Catatan awal berdasarkan hasil pengujian">
      <Text style={styles.body}>FNN memiliki accuracy sedikit lebih tinggi, sedangkan XGBoost menunjukkan recall, F1-score, ROC-AUC, dan PR-AUC yang sedikit lebih tinggi pada hasil pengujian ini.</Text>
      <Text style={styles.body}>Pemilihan model tidak sebaiknya hanya berdasarkan accuracy. Untuk kasus deteksi default, recall kelas Default dan konsekuensi false negative juga perlu dipertimbangkan.</Text>
      <Text style={styles.caution}>Perbedaan metrik relatif kecil. Hasil ini bukan bukti bahwa salah satu model selalu lebih baik pada data lain.</Text>
    </Panel>
  </AppShell>;
}
const styles = StyleSheet.create({
  legend: { flexDirection: "row", alignItems: "center", gap: 7, marginBottom: 20 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  legendText: { color: colors.muted, fontSize: 10, marginRight: 12 },
  metric: { marginBottom: 18 },
  metricHead: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  metricName: { color: colors.text, fontSize: 11, fontWeight: "700" },
  metricValue: { color: colors.muted, fontSize: 10 },
  barLine: { height: 7, backgroundColor: "#1B3044", borderRadius: 5, marginBottom: 5, overflow: "hidden" },
  bar: { height: 7, borderRadius: 5 },
  body: { color: "#AFC0D0", fontSize: 12, lineHeight: 20, marginBottom: 12 },
  caution: { color: colors.amber, fontSize: 11, lineHeight: 18, backgroundColor: "#352D1A", padding: 12, borderRadius: 9 },
});

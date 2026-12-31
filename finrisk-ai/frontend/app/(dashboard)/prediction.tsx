import { useState } from "react";
import { Activity, AlertCircle, CheckCircle2, LoaderCircle } from "lucide-react-native";
import { ScrollView, StyleSheet, Text, TextInput, Pressable, View } from "react-native";
import AppShell from "../../components/AppShell";
import { Panel } from "../../components/Panel";
import { colors } from "../../constants/theme";
import { ModelName, PredictionInput, PredictionResponse, predictRisk } from "../../services/api";

const defaults: PredictionInput = {
  LIMIT_BAL: 20000, SEX: 2, EDUCATION: 2, MARRIAGE: 1, AGE: 24,
  PAY_0: 0, PAY_2: 0, PAY_3: 0, PAY_4: 0, PAY_5: 0, PAY_6: 0,
  BILL_AMT1: 3913, BILL_AMT2: 3102, BILL_AMT3: 689, BILL_AMT4: 0, BILL_AMT5: 0, BILL_AMT6: 0,
  PAY_AMT1: 0, PAY_AMT2: 689, PAY_AMT3: 0, PAY_AMT4: 0, PAY_AMT5: 0, PAY_AMT6: 0,
};
const fields: { key: keyof PredictionInput; label: string; group: string }[] = [
  { key: "LIMIT_BAL", label: "Credit limit (NT$)", group: "Profile" }, { key: "AGE", label: "Age", group: "Profile" },
  { key: "SEX", label: "SEX code (1/2)", group: "Profile" }, { key: "EDUCATION", label: "Education code", group: "Profile" }, { key: "MARRIAGE", label: "Marriage code", group: "Profile" },
  ...(["PAY_0","PAY_2","PAY_3","PAY_4","PAY_5","PAY_6"] as (keyof PredictionInput)[]).map((key) => ({ key, label: `${key} repayment status`, group: "Repayment status" })),
  ...(["BILL_AMT1","BILL_AMT2","BILL_AMT3","BILL_AMT4","BILL_AMT5","BILL_AMT6"] as (keyof PredictionInput)[]).map((key) => ({ key, label: key, group: "Bill statement" })),
  ...(["PAY_AMT1","PAY_AMT2","PAY_AMT3","PAY_AMT4","PAY_AMT5","PAY_AMT6"] as (keyof PredictionInput)[]).map((key) => ({ key, label: key, group: "Previous payment" })),
];

export default function PredictionScreen() {
  const [form, setForm] = useState<PredictionInput>(defaults);
  const [model, setModel] = useState<ModelName>("xgboost");
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const update = (key: keyof PredictionInput, value: string) => setForm((old) => ({ ...old, [key]: Number(value) || 0 }));
  const submit = async () => {
    setLoading(true); setError(""); setResult(null);
    try { setResult(await predictRisk(model, form)); }
    catch (e: any) { setError(e.message || "Terjadi kesalahan saat menghubungi API."); }
    finally { setLoading(false); }
  };
  const groups = ["Profile", "Repayment status", "Bill statement", "Previous payment"];
  return (
    <AppShell title="Risk Prediction" subtitle="Masukkan data finansial untuk memperoleh estimasi probabilitas default dari model machine learning.">
      <Panel title="Prediction configuration" hint="Pilih model yang akan digunakan untuk inferensi.">
        <View style={styles.modelRow}>
          {(["xgboost", "fnn"] as ModelName[]).map((m) => <Pressable key={m} onPress={() => { setModel(m); setResult(null); }} style={[styles.modelButton, model === m && styles.modelActive]}><Text style={[styles.modelText, model === m && { color: colors.cyan }]}>{m === "xgboost" ? "XGBoost" : "Feedforward Neural Network"}</Text><Text style={styles.modelHint}>{m === "xgboost" ? "Tree boosting model" : "Deep learning model"}</Text></Pressable>)}
        </View>
      </Panel>
      {groups.map((group) => <Panel key={group} title={group} hint={group === "Profile" ? "Informasi dasar nasabah" : group === "Repayment status" ? "Riwayat keterlambatan pembayaran" : group === "Bill statement" ? "Tagihan bulanan" : "Jumlah pembayaran sebelumnya"}>
        <View style={styles.fields}>{fields.filter((f) => f.group === group).map((f) => <View key={f.key} style={styles.field}><Text style={styles.label}>{f.label}</Text><TextInput keyboardType="numeric" value={String(form[f.key])} onChangeText={(v) => update(f.key, v)} style={styles.input} placeholderTextColor={colors.muted} /></View>)}</View>
      </Panel>)}
      <Pressable onPress={submit} disabled={loading} style={[styles.submit, loading && { opacity: 0.6 }]}>{loading ? <LoaderCircle color="#06111E" size={18} /> : <Activity color="#06111E" size={18} />}<Text style={styles.submitText}>{loading ? "Analyzing..." : "Run risk prediction"}</Text></Pressable>
      {error ? <View style={styles.error}><AlertCircle size={17} color={colors.red} /><Text style={styles.errorText}>{error}</Text></View> : null}
      {result ? <Panel title="Prediction result" hint="Hasil inferensi dari backend Flask">
        <View style={styles.resultTop}><View><Text style={styles.resultLabel}>DEFAULT PROBABILITY</Text><Text style={styles.prob}>{(result.default_probability * 100).toFixed(2)}%</Text></View><View style={[styles.pill, { backgroundColor: result.prediction === 1 ? "#49212D" : "#123A32" }]}><Text style={{ color: result.prediction === 1 ? colors.red : colors.green, fontWeight: "800", fontSize: 11 }}>{result.class_label}</Text></View></View>
        <View style={styles.track}><View style={[styles.fill, { width: `${Math.min(100, Math.max(0, result.default_probability * 100))}%`, backgroundColor: result.prediction === 1 ? colors.red : colors.green }]} /></View>
        <View style={styles.resultMeta}><Text style={styles.meta}>Model: {result.model}</Text><Text style={styles.meta}>Threshold: {result.threshold}</Text></View>
        <Text style={styles.disclaimer}>{result.disclaimer || "Prototipe akademik; bukan keputusan kredit nyata."}</Text>
      </Panel> : null}
    </AppShell>
  );
}
const styles = StyleSheet.create({
  modelRow: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  modelButton: { flex: 1, minWidth: 190, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.panel2, borderRadius: 11, padding: 15 },
  modelActive: { borderColor: colors.cyan, backgroundColor: "#102D43" },
  modelText: { color: colors.text, fontSize: 12, fontWeight: "800" },
  modelHint: { color: colors.muted, fontSize: 10, marginTop: 5 },
  fields: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  field: { flex: 1, minWidth: 180 },
  label: { color: colors.muted, fontSize: 10, marginBottom: 7, fontWeight: "600" },
  input: { backgroundColor: "#081523", borderColor: colors.border, borderWidth: 1, borderRadius: 8, paddingHorizontal: 11, paddingVertical: 10, color: colors.text, fontSize: 12, outlineStyle: "none" as any },
  submit: { backgroundColor: colors.cyan, borderRadius: 10, padding: 15, flexDirection: "row", gap: 9, justifyContent: "center", alignItems: "center", marginBottom: 18 },
  submitText: { color: "#06111E", fontSize: 12, fontWeight: "900" },
  error: { backgroundColor: "#351B27", borderColor: "#6A2A3D", borderWidth: 1, borderRadius: 10, padding: 14, flexDirection: "row", gap: 9, marginBottom: 18 },
  errorText: { color: "#FDA4AF", fontSize: 11, flex: 1 },
  resultTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  resultLabel: { color: colors.muted, fontSize: 9, letterSpacing: 1, fontWeight: "800" },
  prob: { color: colors.text, fontSize: 32, fontWeight: "900", marginTop: 5 },
  pill: { borderRadius: 20, paddingHorizontal: 13, paddingVertical: 8 },
  track: { height: 8, backgroundColor: "#1B3044", borderRadius: 8, overflow: "hidden", marginTop: 18 },
  fill: { height: 8, borderRadius: 8 },
  resultMeta: { flexDirection: "row", gap: 20, marginTop: 14 },
  meta: { color: colors.muted, fontSize: 10 },
  disclaimer: { color: "#71879B", fontSize: 10, marginTop: 16 },
});

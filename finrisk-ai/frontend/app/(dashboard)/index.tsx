
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  BrainCircuit,
  Database,
  ShieldCheck,
  Zap,
} from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import AppShell from "../../components/AppShell";
import { MetricCard, Panel } from "../../components/Panel";
import { colors } from "../../constants/theme";
import { checkHealth } from "../../services/api";

export default function OverviewScreen() {
  const [apiStatus, setApiStatus] = useState<
    "checking" | "online" | "offline"
  >("checking");

  useEffect(() => {
    checkHealth()
      .then(() => setApiStatus("online"))
      .catch(() => setApiStatus("offline"));
  }, []);

  return (
    <AppShell
      title="Overview"
      subtitle="Ringkasan performa model dan status sistem prediksi risiko kredit."
    >
      <View style={styles.hero}>
        <View style={{ flex: 1 }}>
          <Text style={styles.eyebrow}>
            FINANCIAL INTELLIGENCE PLATFORM
          </Text>
          <Text style={styles.heroTitle}>
            Understand risk.{"\n"}Make informed decisions.
          </Text>
          <Text style={styles.heroText}>
            Eksplorasi prediksi risiko kredit menggunakan machine learning
            yang transparan dan terukur.
          </Text>
          <View style={styles.heroTag}>
            <ShieldCheck size={14} color={colors.green} />
            <Text style={styles.heroTagText}>
              Two ML models integrated
            </Text>
          </View>
        </View>

        <View style={styles.heroIcon}>
          <BrainCircuit
            size={76}
            color={colors.cyan}
            strokeWidth={1.2}
          />
        </View>
      </View>

      <View style={styles.metrics}>
        <MetricCard
          label="TEST DATASET"
          value="6,000"
          detail="Held-out observations"
          accent={colors.cyan}
        />
        <MetricCard
          label="XGBOOST ROC-AUC"
          value="0.7803"
          detail="Test set performance"
          accent={colors.blue}
        />
        <MetricCard
          label="FNN ROC-AUC"
          value="0.7720"
          detail="Test set performance"
          accent={colors.green}
        />
        <MetricCard
          label="MODEL AVAILABLE"
          value="02"
          detail="XGBoost + Feedforward NN"
          accent={colors.amber}
        />
      </View>

      <View style={styles.columns}>
        <Panel
          title="Model performance"
          hint="Evaluasi pada held-out test set"
        >
          <View style={styles.tableHeader}>
            <Text style={styles.th}>MODEL</Text>
            <Text style={styles.th}>ACCURACY</Text>
            <Text style={styles.th}>F1 SCORE</Text>
            <Text style={styles.th}>ROC-AUC</Text>
          </View>

          {[
            ["XGBoost", "78.18%", "0.5447", "0.7803"],
            ["FNN", "79.32%", "0.5343", "0.7720"],
          ].map((r) => (
            <View style={styles.tableRow} key={r[0]}>
              {r.map((v, i) => (
                <Text
                  key={i}
                  style={[
                    styles.td,
                    i === 0 && {
                      color: colors.text,
                      fontWeight: "700",
                    },
                  ]}
                >
                  {v}
                </Text>
              ))}
            </View>
          ))}

          <Text style={styles.note}>
            Nilai berasal dari hasil evaluasi test set notebook 04.
          </Text>
        </Panel>

        <Panel
          title="System status"
          hint="Koneksi layanan backend"
        >
          <View style={styles.statusRow}>
            <View
              style={[
                styles.statusDot,
                {
                  backgroundColor:
                    apiStatus === "online"
                      ? colors.green
                      : apiStatus === "offline"
                        ? colors.red
                        : colors.amber,
                },
              ]}
            />
            <Text style={styles.statusLabel}>
              Flask prediction API
            </Text>
            <Text
              style={[
                styles.statusValue,
                {
                  color:
                    apiStatus === "online"
                      ? colors.green
                      : apiStatus === "offline"
                        ? colors.red
                        : colors.amber,
                },
              ]}
            >
              {apiStatus.toUpperCase()}
            </Text>
          </View>

          <View style={styles.statusRow}>
            <Database size={15} color={colors.cyan} />
            <Text style={styles.statusLabel}>Dataset</Text>
            <Text style={styles.statusValue}>30K records</Text>
          </View>

          <View style={styles.statusRow}>
            <Zap size={15} color={colors.cyan} />
            <Text style={styles.statusLabel}>
              Inference endpoint
            </Text>
            <Text style={styles.statusValue}>/api/predict</Text>
          </View>

          <Text style={styles.note}>
            {apiStatus === "offline"
              ? "Jalankan backend Flask pada port 5000 untuk mengaktifkan koneksi."
              : "Status diperiksa otomatis saat halaman dibuka."}
          </Text>
        </Panel>
      </View>

      <Panel
        title="Project workflow"
        hint="Alur kerja FinRisk AI"
      >
        <View style={styles.workflow}>
          {[
            ["01", "Data preparation", "Cleaning & feature engineering"],
            ["02", "Model development", "XGBoost and neural network"],
            ["03", "Evaluation", "Metrics and threshold selection"],
            ["04", "Explainability", "SHAP-based interpretation"],
          ].map((item, i) => (
            <View style={styles.step} key={item[0]}>
              <View style={styles.stepNo}>
                <Text style={styles.stepNoText}>{item[0]}</Text>
              </View>
              <Text style={styles.stepTitle}>{item[1]}</Text>
              <Text style={styles.stepDesc}>{item[2]}</Text>
              {i < 3 && (
                <ArrowUpRight
                  size={14}
                  color={colors.muted}
                />
              )}
            </View>
          ))}
        </View>
      </Panel>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: "#0C2940",
    borderWidth: 1,
    borderColor: "#174563",
    borderRadius: 18,
    padding: 28,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    overflow: "hidden",
  },
  eyebrow: {
    color: colors.cyan,
    fontSize: 9,
    letterSpacing: 2,
    fontWeight: "800",
    marginBottom: 12,
  },
  heroTitle: {
    color: colors.text,
    fontSize: 30,
    fontWeight: "800",
    lineHeight: 36,
  },
  heroText: {
    color: "#A9BED1",
    fontSize: 12,
    lineHeight: 19,
    maxWidth: 470,
    marginTop: 12,
  },
  heroTag: {
    flexDirection: "row",
    gap: 7,
    alignItems: "center",
    marginTop: 18,
  },
  heroTagText: {
    color: colors.green,
    fontSize: 11,
    fontWeight: "700",
  },
  heroIcon: {
    width: 130,
    height: 130,
    borderRadius: 70,
    backgroundColor: "#123B55",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 22,
  },
  metrics: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 18,
  },
  columns: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  tableHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tableRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: "#172B3D",
  },
  th: {
    color: "#6F879E",
    fontSize: 9,
    fontWeight: "800",
    flex: 1,
  },
  td: {
    color: "#AFC0D0",
    fontSize: 11,
    flex: 1,
  },
  note: {
    color: "#6F879E",
    fontSize: 10,
    marginTop: 14,
    lineHeight: 16,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: "#172B3D",
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusLabel: {
    color: "#AFC0D0",
    fontSize: 11,
    flex: 1,
  },
  statusValue: {
    color: colors.text,
    fontSize: 10,
    fontWeight: "700",
  },
  workflow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  step: {
    flex: 1,
    minWidth: 160,
    backgroundColor: colors.panel2,
    borderRadius: 11,
    padding: 14,
  },
  stepNo: {
    width: 27,
    height: 27,
    borderRadius: 8,
    backgroundColor: "#173B55",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  stepNoText: {
    color: colors.cyan,
    fontSize: 10,
    fontWeight: "800",
  },
  stepTitle: {
    color: colors.text,
    fontSize: 12,
    fontWeight: "700",
  },
  stepDesc: {
    color: colors.muted,
    fontSize: 10,
    marginTop: 5,
  },
});

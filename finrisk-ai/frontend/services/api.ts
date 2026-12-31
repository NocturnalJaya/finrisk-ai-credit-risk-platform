const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || "http://127.0.0.1:5000";

export type ModelName = "xgboost" | "fnn";

export type PredictionInput = {
  LIMIT_BAL: number;
  SEX: number;
  EDUCATION: number;
  MARRIAGE: number;
  AGE: number;
  PAY_0: number;
  PAY_2: number;
  PAY_3: number;
  PAY_4: number;
  PAY_5: number;
  PAY_6: number;
  BILL_AMT1: number;
  BILL_AMT2: number;
  BILL_AMT3: number;
  BILL_AMT4: number;
  BILL_AMT5: number;
  BILL_AMT6: number;
  PAY_AMT1: number;
  PAY_AMT2: number;
  PAY_AMT3: number;
  PAY_AMT4: number;
  PAY_AMT5: number;
  PAY_AMT6: number;
};

export type PredictionResponse = {
  model: string;
  prediction: number;
  class_label: string;
  default_probability: number;
  threshold: number;
  disclaimer?: string;
};

export async function checkHealth() {
  const response = await fetch(`${API_BASE_URL}/api/health`);
  if (!response.ok) throw new Error(`Health check gagal (${response.status})`);
  return response.json();
}

export async function predictRisk(model: ModelName, data: PredictionInput): Promise<PredictionResponse> {
  const response = await fetch(`${API_BASE_URL}/api/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model, data }),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || payload.message || `Prediksi gagal (${response.status})`);
  }
  return payload as PredictionResponse;
}

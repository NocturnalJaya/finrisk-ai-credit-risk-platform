from functools import lru_cache
import joblib
import numpy as np
import pandas as pd
import tensorflow as tf
from config import FEATURES, XGB_MODEL, FNN_MODEL, XGB_PREPROCESSOR, FNN_PREPROCESSOR, THRESHOLDS

class PredictionInputError(ValueError): pass
class ModelLoadError(RuntimeError): pass

class PredictionService:
    def __init__(self):
        required = [XGB_MODEL, FNN_MODEL, XGB_PREPROCESSOR, FNN_PREPROCESSOR]
        missing = [str(p) for p in required if not p.exists()]
        if missing:
            raise ModelLoadError("Artefak berikut tidak ditemukan: " + "; ".join(missing))
        try:
            self.models = {
                "xgboost": joblib.load(XGB_MODEL),
                "fnn": tf.keras.models.load_model(FNN_MODEL)
            }
            self.preprocessors = {
                "xgboost": joblib.load(XGB_PREPROCESSOR),
                "fnn": joblib.load(FNN_PREPROCESSOR)
            }
        except Exception as exc:
            raise ModelLoadError(f"Gagal memuat artefak: {exc}") from exc

    def available_models(self):
        return list(self.models)

    def predict(self, model_name, data):
        name = str(model_name).lower().strip()
        if name not in self.models:
            raise PredictionInputError("Model harus 'xgboost' atau 'fnn'.")
        missing = [c for c in FEATURES if c not in data]
        extra = [c for c in data if c not in FEATURES]
        if missing or extra:
            parts = []
            if missing: parts.append("Fitur kurang: " + ", ".join(missing))
            if extra: parts.append("Fitur tidak dikenal: " + ", ".join(extra))
            raise PredictionInputError(" | ".join(parts))
        row = {}
        for col in FEATURES:
            val = data[col]
            if isinstance(val, bool) or not isinstance(val, (int, float)) or not np.isfinite(val):
                raise PredictionInputError(f"{col} harus berupa angka finite.")
            row[col] = val
        if row["SEX"] not in (1, 2): raise PredictionInputError("SEX harus 1 atau 2.")
        if row["EDUCATION"] not in (0, 1, 2, 3, 4, 5, 6): raise PredictionInputError("EDUCATION harus 0-6.")
        if row["MARRIAGE"] not in (0, 1, 2, 3): raise PredictionInputError("MARRIAGE harus 0-3.")

        frame = pd.DataFrame([row], columns=FEATURES)
        transformed = self.preprocessors[name].transform(frame)
        transformed = np.asarray(transformed, dtype=np.float32)
        if name == "xgboost":
            probability = float(self.models[name].predict_proba(transformed)[0, 1])
        else:
            probability = float(np.asarray(self.models[name].predict(transformed, verbose=0)).reshape(-1)[0])
        threshold = THRESHOLDS[name]
        predicted = int(probability >= threshold)
        return {
            "model": name,
            "default_probability": round(probability, 6),
            "threshold": threshold,
            "prediction": predicted,
            "class_label": "Default (1)" if predicted else "No Default (0)",
            "disclaimer": "Prototipe akademik; bukan keputusan kredit nyata."
        }

@lru_cache(maxsize=1)
def get_service():
    return PredictionService()

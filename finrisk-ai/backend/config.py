from pathlib import Path

PROJECT_DIR = Path(__file__).resolve().parent.parent
MODELS_DIR = PROJECT_DIR / "models"
PROCESSED_DIR = PROJECT_DIR / "data" / "processed"

XGB_MODEL = MODELS_DIR / "xgboost_candidate.joblib"
FNN_MODEL = MODELS_DIR / "fnn_candidate.keras"
XGB_PREPROCESSOR = PROCESSED_DIR / "preprocessor_xgb.joblib"
FNN_PREPROCESSOR = PROCESSED_DIR / "preprocessor_fnn.joblib"

THRESHOLDS = {"xgboost": 0.53, "fnn": 0.58}
FEATURES = [
    "LIMIT_BAL", "SEX", "EDUCATION", "MARRIAGE", "AGE",
    "PAY_0", "PAY_2", "PAY_3", "PAY_4", "PAY_5", "PAY_6",
    "BILL_AMT1", "BILL_AMT2", "BILL_AMT3", "BILL_AMT4", "BILL_AMT5", "BILL_AMT6",
    "PAY_AMT1", "PAY_AMT2", "PAY_AMT3", "PAY_AMT4", "PAY_AMT5", "PAY_AMT6"
]

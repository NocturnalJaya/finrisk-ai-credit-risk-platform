# FinRisk AI Backend

Flask API untuk model XGBoost dan FNN.

## Prasyarat struktur
Pastikan artefak hasil notebook tetap berada di:
- `../models/xgboost_candidate.joblib`
- `../models/fnn_candidate.keras`
- `../data/processed/preprocessor_xgb.joblib`
- `../data/processed/preprocessor_fnn.joblib`

Jangan hapus folder `models/` atau `data/processed/`.

## Install (dari root repository)
```powershell
.\.venv\Scripts\Activate.ps1
python -m pip install -r .\finrisk-ai\backend\requirements.txt
```

## Jalankan (dari folder finrisk-ai)
```powershell
python .\backend\app.py
```
API: `http://127.0.0.1:5000`

Endpoints:
- `GET /api/health`
- `GET /api/models`
- `POST /api/predict`

Request POST berisi `model` (`xgboost` atau `fnn`) dan `data` berupa 23 fitur mentah dataset. Contoh payload lengkap ada di `schemas/prediction_schema.py`.

Threshold validation awal: XGBoost 0.53 dan FNN 0.58. API ini hanya prototipe akademik, bukan alat keputusan kredit.

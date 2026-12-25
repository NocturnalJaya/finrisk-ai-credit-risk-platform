# FinRisk AI

**Credit Default Risk Prediction Using Feedforward Neural Network and XGBoost on a Web App**

Proyek UAP Machine Learning — Class J, Theme: Economy, Data Type: Tabular.

## Tujuan
Membangun aplikasi web untuk memperkirakan risiko gagal bayar kartu kredit menggunakan model Feedforward Neural Network (FNN) dan XGBoost, serta menyediakan evaluasi dan penjelasan prediksi.

## Dataset
- Sumber: [UCI — Default of Credit Card Clients](https://archive.ics.uci.edu/dataset/350/default-of-credit-card-clients)
- Simpan file dataset asli di `data/raw/`.
- Catat versi, tanggal unduh, lisensi, dan atribusi dataset sebelum publikasi.
- Jangan commit data sensitif atau file dataset besar tanpa memeriksa ketentuan lisensinya.

## Struktur Proyek
- `data/`: dataset mentah dan hasil preprocessing.
- `notebooks/`: eksperimen EDA, preprocessing, training, dan evaluasi.
- `backend/`: REST API Python/Flask.
- `frontend/`: aplikasi Expo React Native (Web/Android).
- `models/`: artefak model dan preprocessing.
- `results/`: metrik dan visualisasi eksperimen.
- `tests/`: pengujian backend dan frontend.

## Status
Kerangka direktori awal. Implementasi, hasil eksperimen, dan tautan demo akan ditambahkan selama pengerjaan.

## Rencana Notebook
1. `01_eda.ipynb`
2. `02_preprocessing.ipynb`
3. `03_fnn_training.ipynb`
4. `04_xgboost_training.ipynb`
5. `05_hyperparameter_tuning.ipynb`
6. `06_model_evaluation.ipynb`
7. `07_explainability_fairness.ipynb`

## Menjalankan Proyek
Instruksi instalasi backend dan frontend akan ditambahkan setelah dependency dan konfigurasi diputuskan.

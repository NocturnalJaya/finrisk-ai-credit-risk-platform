# FinRisk AI Frontend

Frontend React Native + Expo Router + React Native Web untuk FinRisk AI.

## 1. Instalasi

Pastikan terminal berada di folder `frontend`, lalu jalankan:

```powershell
npm install
```

## 2. Jalankan backend Flask

Buka terminal pertama di root project, aktifkan virtual environment, lalu jalankan backend sesuai konfigurasi yang sudah berhasil:

```powershell
cd finrisk-ai
python .\backend\app.py
```

Backend harus aktif di `http://127.0.0.1:5000`.

## 3. Jalankan frontend

Buka terminal kedua:

```powershell
cd frontend
npm run web
```

Expo akan menampilkan URL lokal, biasanya `http://localhost:8081`.

## Konfigurasi API

Default API URL adalah `http://127.0.0.1:5000`. Jika alamat backend berbeda, buat file `.env` berdasarkan `.env.example`, lalu ubah `EXPO_PUBLIC_API_URL`.

Jika membuka frontend dari HP fisik, `127.0.0.1` tidak menunjuk ke PC. Ganti alamat API dengan IPv4 PC pada jaringan Wi-Fi yang sama, misalnya `http://192.168.x.x:5000`, dan pastikan Flask dapat menerima koneksi jaringan.

## Catatan

- Dashboard memakai data metrik contoh sebagai placeholder sampai endpoint metrik disediakan backend.
- Prediksi dikirim ke endpoint `POST /api/predict`.
- Format request yang digunakan: `{ "model": "xgboost" | "fnn", "data": { ...fitur... } }`.
- Pastikan nama fitur dan skema request tetap sesuai dengan backend.
- Aplikasi ini merupakan prototipe akademik, bukan sistem keputusan kredit nyata.

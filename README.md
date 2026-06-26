# Panduan Setup: UHO Sentiment Analysis Dashboard

Proyek ini adalah aplikasi dashboard analitik sentimen ulasan fakultas di Universitas Halu Oleo menggunakan algoritma **Support Vector Machine (SVM)**.

---

## 📋 Persyaratan Sistem
- Python 3.10+
- Node.js 18+
- MySQL Server (Laragon direkomendasikan)

---

## 🛠️ Langkah-langkah Setup Pertama Kali

### 1. Persiapan Database (MySQL)
1. Buka Laragon/MySQL Server Anda.
2. Buat database baru dengan nama: `uho_sentimen`.
3. Pastikan konfigurasi di `backend/.env` sudah sesuai:
   ```env
   DATABASE_URL="mysql://root:@localhost:3306/uho_sentimen"
   ```

### 2. Instalasi Dependensi (Backend & Data Science)
Buka terminal di direktori utama proyek, lalu jalankan:
```bash
pip install -r requirements.txt
```

### 3. Sinkronisasi Database (Prisma)
Masuk ke folder backend untuk menyiapkan tabel-tabel database:
```bash
cd backend
prisma generate
prisma db push
cd ..
```

### 4. Pelatihan Model AI (Notebook)
1. Buka file `notebook/sentiment_analysis.ipynb` menggunakan VS Code atau Jupyter Notebook.
2. Jalankan semua sel (**Run All**).
3. Pastikan file model (`svm_model.pkl` & `tfidf_vectorizer.pkl`) sudah terbentuk di folder `backend/app/models/weights/`.

### 5. Seeding Data & Buat Admin
Jalankan script berikut di direktori utama:
```bash
# Memasukkan data ulasan dari CSV ke MySQL
python seed_database.py

# Membuat akun login (admin/admin123)
python create_admin.py
```

### 6. Instalasi Frontend
Buka terminal baru di folder `frontend/`:
```bash
cd frontend
npm install
```

---

## 🚀 Cara Menjalankan Aplikasi

### Menjalankan Backend (Port 8000)
```bash
cd backend
uvicorn app.main:app --reload
```

### Menjalankan Frontend (Port 3000)
```bash
cd frontend
npm run dev
```

Akses aplikasi di browser: [http://localhost:3000](http://localhost:3000)

---

## 👤 Kredensial Login Default
- **Username**: `admin`
- **Password**: `admin123`

---
*Dibuat untuk Universitas Halu Oleo Sentiment Analysis Dashboard.*

Product Requirements Document (PRD)
Project Name: UHO Sentiment Analysis Dashboard
Document Version: 1.1 (Local MVP Focus)
Target Environment: Localhost (Development)
1. Project Overview
Project ini bertujuan untuk membangun sebuah aplikasi dashboard analitik end-to-end yang berfungsi memantau sentimen ulasan masyarakat dan mahasiswa terhadap berbagai fakultas di Universitas Halu Oleo (UHO) berdasarkan data Google Maps. Sistem ini menggunakan Support Vector Machine (SVM) untuk mengklasifikasikan teks ulasan secara otomatis menjadi sentimen (Positif, Negatif, Netral).
2. Core Features
Custom Authentication: Sistem login mandiri berbasis JWT/Session di backend untuk membatasi akses ke dashboard.
NLP AI Engine: Klasifikasi sentimen otomatis pada data ulasan menggunakan model SVM yang telah dilatih secara terpisah.
Executive Metrics (KPIs): Panel visual yang menampilkan Total Ulasan, Rata-rata Rating, dan Persentase Sentimen.
Interactive Charts: Visualisasi data seperti grafik distribusi sentimen dan komparasi antar fakultas di lingkup UHO.
Dynamic Filtering: Fitur untuk menyaring data yang ditampilkan berdasarkan Fakultas tertentu.
Raw Data Table: Tabel detail ulasan (Nama, Teks Asli, Rating, dan Prediksi Sentimen) yang dilengkapi pencarian dan paginasi.
Live Model Testing (Sandbox): Fitur interaktif bagi admin untuk mengetikkan teks ulasan secara manual dan melihat hasil klasifikasi sentimen (Positif/Negatif/Netral) dari model SVM secara real-time. Fitur ini berfungsi untuk keperluan validasi langsung dan pengujian akurasi model oleh admin.
3. User Flow
Akses: Pengguna membuka aplikasi melalui browser lokal (http://localhost:3000).
Login: Mengisi username dan password. Divalidasi oleh backend FastAPI ke database MySQL lokal.
Overview Dashboard: Pengguna melihat agregasi metrik sentimen seluruh fakultas UHO.
Eksplorasi: Pengguna memilih "Fakultas Farmasi" pada filter. Semua grafik dan metrik berubah menyesuaikan data fakultas tersebut.
Validasi Model (Live Testing): Admin masuk ke panel pengujian, mengetikkan ulasan karangan sendiri (misal: "AC di ruang kelas sering mati, sangat panas"), kemudian sistem akan langsung memprosesnya dan menampilkan hasil prediksi model (misal: "Negatif").
Verifikasi: Pengguna mengecek tabel di bagian bawah untuk membaca ulasan spesifik dari hasil scraping yang dilabeli "Negatif" oleh model AI.
Logout: Sesi diakhiri, mengembalikan pengguna ke halaman login.
4. Architecture & Environment
Arsitektur menggunakan pola Client-Server terpisah yang seluruhnya berjalan di local environment:
Frontend Client: Mengelola UI, merender visualisasi, dan mengambil data via REST API.
Backend Server: Mengelola routing API, validasi otentikasi (Custom Auth), kueri database, dan memuat model AI (format .pkl) untuk prediksi data.
Database: RDBMS lokal murni untuk penyimpanan relasional yang persisten.
5. Database Schema (MySQL Local)
Table users (Untuk Autentikasi)
id (INT, PK, Auto Increment)
username (VARCHAR, Unique)
password_hash (VARCHAR)
role (VARCHAR)
Table ulasan_kampus (Untuk Data Dashboard)
id (INT, PK, Auto Increment)
nama_tempat (VARCHAR) - Nama Fakultas
nama_pengguna (VARCHAR)
rating (INT)
teks_ulasan (TEXT)
hasil_sentimen (VARCHAR) - Hasil prediksi: Positif/Negatif/Netral
6. Algoritma, Model & NLP Lifecycle
Pengembangan AI dipisahkan dari pengembangan web, didokumentasikan sepenuhnya di Jupyter Notebook (.ipynb) untuk memperlihatkan tahapan NLP Lifecycle.
Labeling (Rule-based): Karena dataset awal (Excel) tidak memiliki label sentimen, rating bintang dikonversi menjadi label: 4-5 (Positif), 3 (Netral), 1-2 (Negatif).
Text Preprocessing: Case folding, Cleansing, Stopword Removal, dan Stemming (Sastrawi).
Feature Extraction: Menggunakan Term Frequency-Inverse Document Frequency (TF-IDF) untuk vektorisasi teks menjadi representasi matematis.
Modeling: Menggunakan algoritma Support Vector Machine (SVM) dengan kernel linear.
Export Model: Menyimpan model AI (svm_model.pkl) dan Vektorizer (tfidf_vectorizer.pkl) menggunakan joblib agar siap disuntikkan ke dalam backend API.
7. Tech Stack
Semua teknologi difokuskan untuk kemudahan integrasi lokal:
AI / Data Science: Jupyter Notebook, Pandas, Scikit-Learn, Sastrawi.
Backend: FastAPI (Python), Uvicorn, PyJWT (untuk Auth).
Frontend: Next.js (React), Tailwind CSS, Recharts/Chart.js.
Database: MySQL Server (Laragon) dengan ORM Prisma

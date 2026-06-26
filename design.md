UI/UX Design Specifications: UHO Sentiment Dashboard
Dokumen ini memuat panduan desain visual dan tata letak untuk pengembangan antarmuka (Frontend) dashboard Analisis Sentimen Universitas Halu Oleo, mengadaptasi referensi desain Education Platform menjadi sistem pemantauan sentimen analitik.
1. Konsep Visual & Tema
Gaya Desain: Modern, Clean, Minimalist, dengan penggunaan whitespace (ruang kosong) yang lega.
Bentuk Komponen: Menggunakan sudut melengkung (rounded corners) yang lembut pada setiap card dan elemen (radius sekitar 16px hingga 24px).
Efek Visual: Penggunaan drop shadow yang sangat halus pada card putih untuk memberikan efek mengambang (floating) dari background.
Kontras: Tema terang (Light Mode) pada area konten utama untuk keterbacaan data, dipadukan dengan sidebar berwarna gelap (Dark Theme) untuk navigasi yang tegas.
2. Palet Warna (Color Palette)
Diambil dari referensi gambar dan disesuaikan untuk status sentimen:
Tema Dasar:
Sidebar Background: #15132B (Dark Indigo / Navy pekat)
Main Background: #F8F9FD (Abu-abu kebiruan sangat terang)
Card Background: #FFFFFF (Putih murni)
Teks & Tipografi:
Primary Text: #2D3436 (Abu-abu gelap kehitaman) - Untuk judul dan angka KPI.
Secondary Text: #8B89A4 (Abu-abu terang) - Untuk label, sub-judul, dan item navigasi non-aktif.
Warna Aksen (Berdasarkan Sentimen & Metrik):
Accent Primary (Brand): #6C5CE7 (Ungu modern) - Warna tombol aktif, tooltip, dan garis grafik utama.
Sentimen Positif / Sukses: #00B894 (Hijau Tosca) - Untuk label Positif, metrik yang naik, card KPI.
Sentimen Netral / Peringatan: #FDCB6E (Kuning Pastel / Oranye terang) - Untuk label Netral.
Sentimen Negatif / Bahaya: #FF7675 (Merah Muda / Coral) - Untuk label Negatif, metrik peringatan.
3. Tipografi
Menggunakan keluarga font Sans-Serif yang modern, bersih, dan mudah dibaca pada ukuran kecil (tabel) maupun besar (angka KPI).
Font Primary: Inter atau Poppins (Google Fonts).
Ukuran Spesifik:
H1 (Page Title): 24px, Bold.
KPI Numbers: 32px - 40px, Semi-Bold.
Body Text (Tabel/Ulasan): 14px, Regular.
Small Labels: 12px, Medium (dengan uppercase opsional).
4. Struktur Tata Letak (Layout Structure)
Antarmuka dibagi menjadi 3 area utama, mengadopsi persis seperti referensi:
A. Sidebar Navigasi (Kiri - Fixed)
Warna: #15132B
Elemen:
Logo: Logo UHO atau ikon Analytics di sudut kiri atas.
Menu Navigasi: * 📊 Dashboard Utama (Aktif)
🏢 Filter Fakultas
🧪 Sandbox (Live Testing Model)
⚙️ Pengaturan
Profil Admin: Terletak di paling bawah (Avatar, Nama Admin, tombol Logout).
B. Header / Topbar (Atas)
Elemen:
Sapaan Admin: "Halo, Admin UHO 👋"
Global Filter (Dropdown): Pemilihan Fakultas (Semua Fakultas, Fakultas Teknik, Farmasi, dll). Ini menggantikan fungsi Search Bar pada gambar referensi.
Ikon Notifikasi dan Avatar Pengguna di sebelah kanan.
C. Area Konten Utama (Scrollable)
Membawa data dari PRD dan meletakkannya dalam layout grid.
Bagian 1: KPI Cards (Baris Paling Atas)
Merujuk pada deretan card warna-warni di atas grafik.
Card 1 (Ungu): Total Ulasan (Contoh: 317)
Card 2 (Hijau): Rata-rata Rating (Contoh: ⭐ 4.6)
Card 3 (Kuning): Total Sentimen Positif (Contoh: 254)
Card 4 (Merah): Total Sentimen Negatif (Contoh: 12)
Bagian 2: Visualisasi Grafik (Baris Tengah)
Kiri (Lebar 60-70%): Bar Chart membandingkan jumlah ulasan positif vs negatif per fakultas. Desainnya melengkung halus dengan tooltip interaktif (mirip chart Learning Activity di gambar).
Kanan (Lebar 30-40%): Donut Chart atau Circular Progress (menggantikan Grammar Test di gambar). Menampilkan rasio persentase keseluruhan (Misal: 80% Positif, 15% Netral, 5% Negatif) dengan daftar legenda di bawahnya.
Bagian 3: Tabel Ulasan Mentah & Sandbox (Baris Bawah)
Menggantikan daftar Upcoming Classes.
Tabel Ulasan: Daftar baris dengan kolom: Nama Pengguna, Rating, Potongan Teks Ulasan, dan Label Sentimen (berbentuk badge warna: Hijau/Merah/Kuning).
Tombol Aksi: Di tiap baris ulasan, ada tombol "Lihat Detail" untuk membaca ulasan utuh.
5. Konsep Komponen Live Testing (Sandbox)
Karena fitur ini sangat spesifik sesuai PRD, ada dua opsi penempatan yang disarankan agar tetap clean:
Opsi A (Halaman Terpisah): Saat menu "Sandbox" di sidebar di-klik, layar berubah menjadi sebuah antarmuka chat atau form input besar di tengah layar untuk menguji teks.
Opsi B (Floating Panel): Sebuah card khusus (mungkin di bawah Donut Chart) berisikan text area dan tombol "Analisa". Hasil SVM akan muncul sebagai notifikasi langsung (pop-up toast atau label warna di bawah form).
6. Spesifikasi Tailwind CSS (Utility Classes Target)
Untuk mempermudah development, berikut gambaran class dasar yang digunakan:
Card Wrapper: bg-white rounded-2xl shadow-sm p-6
Sidebar: bg-[#15132B] w-64 h-screen fixed text-[#8B89A4]
Page Background: bg-[#F8F9FD] min-h-screen pl-64
Positive Badge: bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium

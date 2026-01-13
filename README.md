# Smart Home Control - Aplikasi Web Kontrol Rumah Pintar

Aplikasi web untuk kontrol rumah pintar dengan fokus pada UI/UX yang user-friendly, modern, dan futuristik.

## 🎨 Fitur Desain

- **Dark Mode Futuristik** dengan neon accent colors
- **Mobile-First Design** - Optimized untuk mobile, tetap rapi di desktop
- **Smooth Animations** - Transisi halus dan feedback visual
- **User-Friendly Interface** - Mudah dipahami pengguna awam
- **Intuitive Navigation** - Navigasi jelas dengan bottom navigation untuk mobile

## 📁 Struktur File

```
smarthome/
├── index.html              # Halaman Login
├── owner-dashboard.html    # Dashboard Pemilik Rumah
├── owner-energy.html       # Laporan Penggunaan Energi
├── owner-schedule.html     # Jadwal / Riwayat Tegangan
├── user-dashboard.html     # Beranda User Biasa
├── user-devices.html       # Kontrol Perangkat
├── user-status.html        # Status Perangkat
├── css/
│   └── style.css          # Styling utama
└── js/
    ├── auth.js            # Authentication & Role Management
    ├── navigation.js       # Navigasi SPA-like
    └── simulation.js       # Simulasi grafik tegangan
```

## 🚀 Cara Menggunakan

1. **Buka `index.html`** di browser
2. **Login dengan credentials berikut:**

   **Pemilik Rumah:**
   - Username: `owner`
   - Password: `owner123`
   - Role: Pemilik Rumah

   **Anggota Keluarga:**
   - Username: `user`
   - Password: `user123`
   - Role: Anggota Keluarga

3. **Navigasi:**
   - Gunakan bottom navigation untuk mobile
   - Klik menu untuk berpindah halaman
   - Setiap aksi memiliki feedback visual

## 🎯 Fitur Aplikasi

### Pemilik Rumah (Owner)
- **Dashboard**: Overview dengan grafik tegangan real-time
- **Laporan Energi**: Monitor konsumsi energi (harian/mingguan/bulanan)
- **Jadwal Tegangan**: Riwayat monitoring tegangan listrik

### Anggota Keluarga (User)
- **Beranda**: Status rumah dan tegangan listrik
- **Kontrol Perangkat**: Toggle ON/OFF dan mode perangkat
- **Status Perangkat**: Monitor status semua perangkat

## 💡 Teknologi

- Pure HTML5
- CSS3 dengan custom properties (CSS variables)
- Vanilla JavaScript (ES6+)
- Canvas API untuk grafik
- LocalStorage untuk persistensi data

## 🎨 Skema Warna

- **Background**: Dark blue (#0a0e27, #141b2d)
- **Accent Primary**: Cyan neon (#00d4ff)
- **Accent Secondary**: Purple (#7b2cbf)
- **Success**: Green (#00ff88)
- **Warning**: Yellow (#ffb800)
- **Danger**: Red (#ff3366)

## 📱 Responsive Design

- **Mobile First**: Optimized untuk layar kecil
- **Tablet**: Layout menyesuaikan dengan grid system
- **Desktop**: Maksimal lebar konten untuk readability

## ✨ Animasi & Interaksi

- Slide up animations untuk cards
- Hover effects pada semua interaktif elements
- Smooth transitions pada semua state changes
- Loading indicators
- Success notifications dengan auto-dismiss

## 🔒 Authentication

- Session-based authentication menggunakan sessionStorage
- Role-based access control
- Auto-redirect jika tidak authenticated

---

**Dibuat untuk tugas IMK (Interaksi Manusia dan Komputer)**
*Focus: UI/UX Design & User Experience*

# CKG CareTrack

Prototipe akademik front-end untuk pemantauan tindak lanjut pasien temuan Cek Kesehatan Gratis (CKG), mengikuti arah visual dan alur pada ekspor Stitch di folder proyek ini.

## Menjalankan aplikasi

Aplikasi menggunakan HTML, CSS, dan JavaScript tanpa proses build atau dependensi npm.

1. Buka `index.html` di browser modern, atau jalankan server statis dari folder ini, misalnya `python -m http.server 8000`.
2. Kunjungi `http://localhost:8000`.
3. Masuk menggunakan akun demo yang sudah terisi di halaman login. Form ini bukan autentikasi produksi.

## Status kesiapan deployment

- Jenis aplikasi: situs statis (HTML/CSS/JavaScript).
- Entry point: `index.html` di root repository.
- Build command dan instalasi dependensi: tidak diperlukan.
- Framework preset Vercel: pilih **Other**.
- Output: file statis di root project; tidak ada server atau environment variable.
- Aset login dirujuk dengan path relatif dan ikut tersedia dalam repository ini.
- Ekspor HTML/screenshot Stitch dan gambar WhatsApp yang tidak dipakai aplikasi dikecualikan dari repository publik; hanya gambar hero login yang dipakai runtime disertakan.

Untuk konfigurasi Vercel, biarkan **Build Command** dan **Install Command** kosong/tidak di-override. Biarkan **Output Directory** pada nilai default Vercel untuk preset **Other** agar `index.html` di root dipublikasikan.

## Deploy ke Vercel melalui GitHub

1. Pastikan repository GitHub yang akan dibuat berisi seluruh folder project ini, terutama `index.html`, `styles.css`, `app.js`, dan folder `login_ckg_caretrack/images/` yang dipakai halaman login.
2. Tinjau berkas yang akan dipublikasikan sebelum push. Repository publik dan deployment publik bisa dilihat siapa pun. Jangan unggah data pasien nyata, kredensial, file `.env`, ekspor data CSV, atau file privat.
3. Di Vercel, pilih **Add New → Project**, hubungkan GitHub, dan impor repository yang telah dibuat.
4. Pilih preset **Other**, root directory repository, tanpa build/install command, dan output directory default. Klik **Deploy**.
5. Setelah deployment berhasil, buka URL `.vercel.app` yang diberikan Vercel dan uji login demo, navigasi, data pasien, dan halaman login. Push berikutnya ke branch yang terhubung akan memicu deployment baru.

Folder ini belum memakai Git dan tidak membutuhkan `package.json`. Buat repository GitHub tanpa README, license, atau template tambahan jika akan mengunggah isi folder ini sebagai commit pertama.

## Modul

- Dashboard dengan KPI, grafik, distribusi diagnosis, dan daftar prioritas.
- Direktori pasien dengan pencarian, filter, pagination, tambah/edit pasien, detail, dan ekspor CSV.
- Monitoring tindak lanjut dengan filter status, form pencatatan, dan riwayat aktivitas.
- Analitik dengan label data simulasi dan contoh tabel regresi logistik.
- Laporan dengan filter periode/penyakit, ekspor CSV, dan pratinjau cetak.
- Pengaturan fasilitas, contoh manajemen pengguna, dan audit trail lokal.

Semua 300 rekam awal dan nilai klinis adalah data sintetis. Perubahan data tersimpan di `localStorage` browser; sesi demo tersimpan di `sessionStorage`. Hapus data situs untuk mengembalikan seed awal.

## Batasan keamanan dan integrasi

Ini adalah demo lokal tanpa backend, validasi identitas, kontrol akses server, audit trail produksi, maupun integrasi SATUSEHAT/BPJS. Jangan memasukkan informasi pasien nyata atau kredensial sensitif. Data simulasi bukan untuk keputusan klinis.

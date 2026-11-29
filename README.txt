ARM MESSAGE STORAGE — VERCEL + NEON

Isi paket:
- admin.html                    Halaman inbox admin sederhana
- api/messages.js               API kirim, lihat, ubah status, hapus pesan
- api/admin/login.js            Login admin dengan token bertanda tangan
- db/schema.sql                 Struktur tabel database
- contact-form-integration.js  Handler untuk form Contact pada front.html
- package.json                  Dependency Neon

1. DATABASE DI VERCEL
- Buka Vercel Dashboard > project portfolio > Storage / Integrations.
- Install Neon dari Vercel Marketplace, lalu hubungkan ke project.
- Pastikan environment variable DATABASE_URL tersedia untuk Production (dan Preview jika diperlukan).
- Buka Neon SQL Editor dan jalankan isi db/schema.sql.

2. ENVIRONMENT VARIABLES
Tambahkan di Vercel > Project > Settings > Environment Variables:
DATABASE_URL = otomatis dari integrasi Neon (pastikan tersedia)
ADMIN_PASSWORD = buat password admin yang kuat
ADMIN_SECRET = string acak panjang minimal 32 karakter

Jangan pernah menaruh nilai rahasia ini di HTML atau JavaScript browser.
Setelah menambah/mengubah env, redeploy project.

3. DEPENDENCY
Jalankan:
npm install
Commit package.json dan package-lock.json ke repository.

4. HUBUNGKAN FORM CONTACT
Buka script.js portfolio.
Cari handler submit lama untuk #contact-form (terutama yang membuat mailto).
Ganti handler lama tersebut dengan isi contact-form-integration.js.
Jangan memasang dua handler submit pada form yang sama.
ID form dan input harus sama seperti front.html:
contact-form, sender-name, sender-email, sender-message.

5. DEPLOY
Letakkan admin.html dan folder api/ di root project yang sama dengan front.html.
Contoh:
/
  front.html
  admin.html
  script.js
  style.css
  package.json
  /api
    messages.js
    /admin
      login.js
  /db
    schema.sql

Deploy ulang ke Vercel.
Buka https://DOMAIN-KAMU/admin.html untuk login.

CATATAN
- Admin login berlaku 8 jam dan token disimpan di sessionStorage tab browser.
- API pesan publik hanya menerima nama, email, dan pesan; API daftar/hapus/status pesan butuh token admin.
- Data tersimpan di Neon Postgres, bukan filesystem Vercel.
- Jangan mengirim secret/password ke frontend.
- Untuk production publik, pertimbangkan rate limiting/CAPTCHA pada endpoint kirim pesan.

# Web Security Header & Cookie Checker

Aplikasi web sederhana berbasis **Node.js (Express)** dan **HTML/CSS/JavaScript** untuk mengecek kelengkapan *HTTP security headers* dasar dan atribut *cookie* dari sebuah URL target.

## Fitur Utama
- Mengecek keberadaan header `Content-Security-Policy`, `X-Frame-Options`, dan `Strict-Transport-Security`.
- Mengecek header `Set-Cookie` serta atribut `HttpOnly`, `Secure`, dan `SameSite`.
- Menampilkan ringkasan risiko dasar (seperti potensi XSS, Clickjacking, atau koneksi turun ke HTTP) secara singkat.

## Cara Menjalankan
1. *Clone* repositori ini:
   ```bash
   git clone [https://github.com/haysaachan/web-security-header-cookie-checker.git](https://github.com/haysaachan/web-security-header-cookie-checker.git)
   cd web-security-header-cookie-checker

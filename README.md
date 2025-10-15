# 🧩 Himatif Backend
Himatif Web Backend

### Install Node.js (LTS v22)

1. Buka situs resmi Node.js:  
   👉 [https://nodejs.org/en](https://nodejs.org/en)
2. Pilih **LTS (Long Term Support)** — biasanya versi **22.x.x**
3. Download sesuai OS kamu:
   - **Windows** → `node-v22.x.x-x64.msi`
   - **Mac/Linux** → gunakan installer sesuai sistem
4. Jalankan installer → klik *Next* terus sampai selesai.
5. Setelah selesai, buka terminal (CMD / PowerShell / VS Code Terminal) dan cek:

```bash
node -v
npm -v
```

Contoh output:
```
node v22.3.0
npm 10.8.2
```

✅ Artinya Node.js dan NPM sudah siap digunakan.

---

## 🚀 Setup Langkah Demi Langkah

### 1️⃣ Buat Database

Buka **phpMyAdmin** atau terminal MySQL, lalu jalankan:

```sql
CREATE DATABASE db_himatif_web;
```

---

### 2️⃣ Import File SQL

Jika kamu sudah memiliki file `himatif_web.sql`, lakukan salah satu cara berikut:

**Via phpMyAdmin:**
1. Pilih database `db_himatif_web`
2. Klik tab **Import**
3. Upload file `himatif_web.sql`
4. Klik **Go**

**Atau via terminal:**
```bash
mysql -u root db_himatif_web < himatif_web.sql
```

---

### 3️⃣ Konfigurasi File `.env`

Ubah nama file `.env-example` menjadi `.env`, lalu isi dengan:

```
PORT=4000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=db_himatif_web
```

> ⚠️ Jangan upload file `.env` ke GitHub karena berisi data sensitif.

---

### 4️⃣ Install Dependensi

Pastikan berada di folder root project, lalu jalankan:

```bash
npm install
```

Atau singkatnya:

```bash
npm i
```

---

### 5️⃣ Jalankan Server

Untuk menjalankan backend:

```bash
npm start
```
---

### 6️⃣ Cek Server

Buka browser dan akses:

```
http://localhost:4000
```

Jika berhasil, terminal akan menampilkan pesan seperti:

```
{"message":"API aktif"}
```

---

## 📄 Rangkuman

| Tahap | Perintah / Aksi |
|-------|------------------|
| Buat Database | `CREATE DATABASE db_himatif_web;` |
| Import SQL | `mysql -u root db_himatif_web < file.sql` |
| Buat File `.env` | Isi variabel koneksi DB |
| Install Dependensi | `npm install` |
| Jalankan Server | `npm start` |

---

💡 **Catatan:**
- Pastikan Node.js sudah terinstal di komputer kamu.
- Gunakan `npm run dev` untuk auto-reload (jika `nodemon` tersedia).
- File `.env` wajib ada sebelum menjalankan server.

---

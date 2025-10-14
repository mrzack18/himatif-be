require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const PORT = process.env.PORT || 4000;

const usersRoutes = require('./routes/users');
const pengurusRoutes = require('./routes/pengurus');
const divisiRoutes = require("./routes/divisi");
const beritaRoutes = require('./routes/berita');
const authRoutes = require('./routes/auth');
const middlewareLogRequest = require('./middleware/logs');
const basicAuth = require('./middleware/basicAuth');

const app = express();

// 🟢 Izinkan semua origin (CORS)
app.use(cors());

// 🧩 JSON parser
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API aktif' });
});

// 🖼️ Akses folder gambar tanpa auth
app.use('/image', express.static(path.join(process.cwd(), 'public', 'image')));

// 🔒 Auth & log middleware (kecuali untuk /image)
app.use((req, res, next) => {
  if (req.path.startsWith('/image')) {
    return next(); // lewati auth dan log untuk folder /image
  }
  basicAuth(req, res, () => middlewareLogRequest(req, res, next));
});

// 🧩 Routing
app.use('/berita', beritaRoutes);
app.use('/pengurus', pengurusRoutes);
app.use("/divisi", divisiRoutes);
app.use('/users', usersRoutes);
app.use('/auth', authRoutes);

// 🚀 Jalankan server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

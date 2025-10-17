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
const verifyToken = require('./middleware/verifyToken');

const app = express();

// ✅ Izinkan semua origin (CORS)
app.use(cors());
app.use(express.json());

// ✅ Root endpoint
app.get('/', (req, res) => {
  res.json({ message: 'API aktif' });
});

// ✅ Folder publik (gambar, file, dsb)
app.use('/image', express.static(path.join(process.cwd(), 'public', 'image')));

// ✅ Middleware Global
app.use((req, res, next) => {
  // 1️⃣ Public route (tanpa auth)
  const isPublicRoute =
    req.path.startsWith('/auth') ||          // login/register
    req.path.startsWith('/image') ||         // folder public
    (req.method === 'GET' && req.path.startsWith('/berita')) || // berita GET publik
    (req.method === 'GET' && req.path.startsWith('/pengurus')); // pengurus GET publik

  if (isPublicRoute) {
    return next();
  }

  // 2️⃣ Private route → harus lewat verifyToken dan log
  verifyToken(req, res, () => middlewareLogRequest(req, res, next));
});

// ✅ Routes
app.use('/auth', authRoutes);
app.use('/berita', beritaRoutes);
app.use('/pengurus', pengurusRoutes);
app.use("/divisi", divisiRoutes);
app.use('/users', usersRoutes);

// ✅ Jalankan server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

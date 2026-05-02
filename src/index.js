process.env.TZ = 'Asia/Jakarta';

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const PORT = process.env.PORT || 4000;

const usersRoutes = require('./routes/users');
const pengurusRoutes = require('./routes/pengurus');
const divisiRoutes = require("./routes/divisi");
const beritaRoutes = require('./routes/berita');
const registrasiRoutes = require('./routes/registrasi');
const registrationSettingsRoutes = require('./routes/registrationSettings');
const authRoutes = require('./routes/auth');
const middlewareLogRequest = require('./middleware/logs');
const verifyToken = require('./middleware/verifyToken');

const app = express();

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin']
}));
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
    (req.method === 'GET' && req.path.startsWith('/pengurus')) || // pengurus GET publik
    (req.method === 'POST' && req.path.startsWith('/registrasi')) || // registrasi POST publik
    (req.method === 'GET' && req.path === '/registration-settings/status'); // cek status pendaftaran publik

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
app.use('/registrasi', registrasiRoutes);
app.use('/registration-settings', registrationSettingsRoutes);
app.use('/users', usersRoutes);

// ✅ Jalankan server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

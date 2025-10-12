const multer = require("multer");
const path = require("path");
const fs = require("fs");

/**
 * Middleware upload dinamis (contoh: uploadTo('pengurus'))
 */
const uploadTo = (folderName) => {
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      // 🔥 Gunakan process.cwd() agar selalu ke root project, bukan folder /src/
      const uploadPath = path.join(
        process.cwd(),
        "public",
        "image",
        folderName
      );

      // Buat folder otomatis kalau belum ada
      fs.mkdirSync(uploadPath, { recursive: true });
      console.log("🟢 Upload path:", uploadPath);

      cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
      const timestamp = Date.now();
      const ext = path.extname(file.originalname);
      const baseName = path.basename(file.originalname, ext);
      cb(null, `${timestamp}-${baseName}${ext}`);
    },
  });

  return multer({ storage });
};

module.exports = uploadTo;

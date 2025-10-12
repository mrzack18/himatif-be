const path = require("path");
const fs = require("fs");
const beritaModel = require("../models/berita");

// GET ALL
const getAllBerita = async (req, res) => {
  try {
    const [data] = await beritaModel.getAllBerita();
    res.json({
      message: "Get all berita success",
      data,
    });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error });
  }
};

// GET BY ID
const getBeritaById = async (req, res) => {
  const { id } = req.params;
  try {
    const [data] = await beritaModel.getBeritaById(id);
    if (data.length === 0)
      return res.status(404).json({ message: "Data not found" });

    res.json({
      message: "Get berita by ID success",
      data: data[0],
    });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error });
  }
};

// 🔹 GET BY SLUG
const getBeritaBySlug = async (req, res) => {
  const { slug } = req.params;
  try {
    const [data] = await beritaModel.getBeritaBySlug(slug);
    if (data.length === 0)
      return res.status(404).json({ message: "Data not found" });

    res.json({
      message: "Get berita by slug success",
      data: data[0],
    });
  } catch (error) {
    console.error("❌ Error get by slug:", error);
    res.status(500).json({ message: "Internal Server Error", error });
  }
};

// CREATE (dengan upload foto)
const createBerita = async (req, res) => {
  try {
    // ambil path foto kalau ada file upload
    const imagePath = req.file ? `image/berita/${req.file.filename}` : null;

    const data = {
      ...req.body,
      image: imagePath,
    };

    await beritaModel.createBerita(data);
    res.json({ message: "Create berita success" });
  } catch (error) {
    console.error("❌ Error create berita:", error);
    res.status(500).json({ message: "Internal Server Error", error });
  }
};

// UPDATE (dengan upload foto baru)
const updateBerita = async (req, res) => {
  const { id } = req.params;
  try {
    const imagePath = req.file ? `image/berita/${req.file.filename}` : undefined;

    // jika ada foto baru, hapus foto lama
    if (imagePath) {
      const [existingData] = await beritaModel.getBeritaById(id);
      if (existingData.length > 0 && existingData[0].image) {
        const oldPath = path.join(__dirname, "../public", existingData[0].image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
    }

    const data = {
      ...req.body,
      ...(imagePath && { image: imagePath }),
    };

    const [result] = await beritaModel.updateBerita(id, data);
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "No data updated" });

    res.json({ message: "Update berita success" });
  } catch (error) {
    console.error("❌ Error update berita:", error);
    res.status(500).json({ message: "Internal Server Error", error });
  }
};

// DELETE (hapus data + foto dari folder)
const deleteBerita = async (req, res) => {
  const { id } = req.params;
  try {
    const [existingData] = await beritaModel.getBeritaById(id);
    if (existingData.length === 0)
      return res.status(404).json({ message: "Data not found" });

    if (existingData[0].image) {
      const oldPath = path.join(__dirname, "../public", existingData[0].image);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    const [result] = await beritaModel.deleteBerita(id);
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Data not found" });

    res.json({ message: "Delete berita success" });
  } catch (error) {
    console.error("❌ Error delete berita:", error);
    res.status(500).json({ message: "Internal Server Error", error });
  }
};

module.exports = {
  getAllBerita,
  getBeritaById,
  getBeritaBySlug, // ✅ balik lagi
  createBerita,
  updateBerita,
  deleteBerita,
};

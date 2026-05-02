const pengurusModel = require("../models/pengurus");
const path = require("path");
const fs = require("fs");

// GET ALL
const getAllPengurus = async (req, res) => {
  try {
    const [data] = await pengurusModel.getAllPengurus();
    res.json({
      message: "Get all pengurus success",
      data,
    });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error });
  }
};

// GET BY ID
const getPengurusById = async (req, res) => {
  const { id } = req.params;
  try {
    const [data] = await pengurusModel.getPengurusById(id);
    if (data.length === 0)
      return res.status(404).json({ message: "Data not found" });

    res.json({
      message: "Get pengurus by ID success",
      data: data[0],
    });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error });
  }
};

// CREATE (dengan upload foto)
const createPengurus = async (req, res) => {
  try {
    // ambil path foto kalau ada file upload
    const fotoPath = req.file ? `image/pengurus/${req.file.filename}` : null;

    const data = {
      ...req.body,
      foto: fotoPath,
    };

    await pengurusModel.createPengurus(data);
    res.json({ message: "Create pengurus success" });
  } catch (error) {
    console.error("Error creating pengurus:", error);
    res.status(500).json({ message: "Internal Server Error", error });
  }
};

// UPDATE (dengan upload foto)
const updatePengurus = async (req, res) => {
  const { id } = req.params;
  try {
    // ambil path foto baru kalau ada upload
    const fotoPath = req.file
      ? `image/pengurus/${req.file.filename}`
      : undefined;

    // jika ada foto baru, hapus foto lama
    if (fotoPath) {
      const [existingData] = await pengurusModel.getPengurusById(id);
      if (existingData.length > 0 && existingData[0].foto) {
        const oldPath = path.join(__dirname, "../public", existingData[0].foto);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
    }

    const data = {
      ...req.body,
      ...(fotoPath && { foto: fotoPath }), // hanya update kalau ada foto baru
    };

    const [result] = await pengurusModel.updatePengurus(id, data);
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "No data updated" });

    res.json({ message: "Update pengurus success" });
  } catch (error) {
    console.error("Error updating pengurus:", error);
    res.status(500).json({ message: "Internal Server Error", error });
  }
};

// DELETE (hapus data + foto dari folder)
const deletePengurus = async (req, res) => {
  const { id } = req.params;
  try {
    // ambil data lama buat hapus file foto
    const [existingData] = await pengurusModel.getPengurusById(id);
    if (existingData.length === 0)
      return res.status(404).json({ message: "Data not found" });

    // hapus file foto dari folder
    if (existingData[0].foto) {
      const oldPath = path.join(__dirname, "../public", existingData[0].foto);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    const [result] = await pengurusModel.deletePengurus(id);
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Data not found" });

    res.json({ message: "Delete pengurus success" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error });
  }
};

module.exports = {
  getAllPengurus,
  getPengurusById,
  createPengurus,
  updatePengurus,
  deletePengurus,
};

const divisiModel = require("../models/divisi");

const getAllDivisi = async (req, res) => {
  try {
    const [data] = await divisiModel.getAllDivisi();

    return res.status(200).json({
      statusCode: 200,
      message: "success",
      data,
    });
  } catch (err) {
    return res.status(500).json({
      statusCode: 500,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

const getDivisiById = async (req, res) => {
  const { id } = req.params;

  try {
    const [data] = await divisiModel.getDivisiById(id);

    if (!data || data.length === 0) {
      return res.status(404).json({
        statusCode: 404,
        message: "Divisi not found",
      });
    }

    return res.status(200).json({
      statusCode: 200,
      message: "success",
      data: data[0],
    });
  } catch (err) {
    return res.status(500).json({
      statusCode: 500,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

const createDivisi = async (req, res) => {
  try {
    const { nama_divisi, deskripsi } = req.body;

    if (!nama_divisi) {
      return res.status(400).json({
        statusCode: 400,
        message: "Field nama_divisi wajib diisi",
      });
    }

    const data = { nama_divisi, deskripsi };
    const [result] = await divisiModel.createDivisi(data);

    return res.status(201).json({
      statusCode: 201,
      message: "success",
      data: {
        id: result.insertId,
        nama_divisi,
        deskripsi,
      },
    });
  } catch (err) {
    return res.status(500).json({
      statusCode: 500,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

const updateDivisi = async (req, res) => {
  const { id } = req.params;
  const { nama_divisi, deskripsi } = req.body;

  try {
    const updatedData = {};

    if (nama_divisi) updatedData.nama_divisi = nama_divisi;
    if (deskripsi) updatedData.deskripsi = deskripsi;

    if (Object.keys(updatedData).length === 0) {
      return res.status(400).json({
        statusCode: 400,
        message: "Tidak ada data yang diupdate",
      });
    }

    const [result] = await divisiModel.updateDivisi(id, updatedData);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        statusCode: 404,
        message: "Divisi not found",
      });
    }

    return res.status(200).json({
      statusCode: 200,
      message: "success",
      data: { id, ...updatedData },
    });
  } catch (err) {
    return res.status(500).json({
      statusCode: 500,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

const deleteDivisi = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await divisiModel.deleteDivisi(id);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        statusCode: 404,
        message: "Divisi not found",
      });
    }

    return res.status(200).json({
      statusCode: 200,
      message: "success",
      data: { id },
    });
  } catch (err) {
    return res.status(500).json({
      statusCode: 500,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

module.exports = {
  getAllDivisi,
  getDivisiById,
  createDivisi,
  updateDivisi,
  deleteDivisi,
};

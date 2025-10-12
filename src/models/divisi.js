const dbPool = require("../config/database");

// GET semua divisi
const getAllDivisi = () => {
  const SQLQuery = "SELECT * FROM divisi ORDER BY id DESC";
  return dbPool.execute(SQLQuery);
};

// GET divisi by ID
const getDivisiById = (id) => {
  const SQLQuery = "SELECT * FROM divisi WHERE id = ?";
  return dbPool.execute(SQLQuery, [id]);
};

// CREATE divisi
const createDivisi = (data) => {
  const SQLQuery = `
    INSERT INTO divisi (nama_divisi, deskripsi)
    VALUES (?, ?)
  `;
  const values = [data.nama_divisi, data.deskripsi];
  return dbPool.execute(SQLQuery, values);
};

// UPDATE divisi
const updateDivisi = (id, data) => {
  const fields = [];
  const values = [];

  if (data.nama_divisi) {
    fields.push("nama_divisi = ?");
    values.push(data.nama_divisi);
  }
  if (data.deskripsi) {
    fields.push("deskripsi = ?");
    values.push(data.deskripsi);
  }

  if (fields.length === 0) {
    return Promise.resolve([{ affectedRows: 0 }]);
  }

  const SQLQuery = `
    UPDATE divisi
    SET ${fields.join(", ")}, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `;

  values.push(id);
  return dbPool.execute(SQLQuery, values);
};

// DELETE divisi
const deleteDivisi = (id) => {
  const SQLQuery = "DELETE FROM divisi WHERE id = ?";
  return dbPool.execute(SQLQuery, [id]);
};

module.exports = {
  getAllDivisi,
  getDivisiById,
  createDivisi,
  updateDivisi,
  deleteDivisi,
};

const dbPool = require('../config/database');

// READ ALL
const getAllPengurus = () => {
  const sqlQuery = `
    SELECT p.*, d.nama_divisi 
    FROM pengurus p
    LEFT JOIN divisi d ON p.divisi_id = d.id
    ORDER BY d.id, p.jabatan;
  `;
  return dbPool.execute(sqlQuery);
};

// READ BY ID
const getPengurusById = (id) => {
  const sqlQuery = `
    SELECT p.*, d.nama_divisi 
    FROM pengurus p
    LEFT JOIN divisi d ON p.divisi_id = d.id
    WHERE p.id = ?;
  `;
  return dbPool.execute(sqlQuery, [id]);
};

// CREATE
const createPengurus = (data) => {
  const sqlQuery = `
    INSERT INTO pengurus (
      nama,
      nama_panggilan,
      jabatan,
      foto,
      kutipan,
      instagram,
      linkedin,
      status,
      periode,
      divisi_id
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  const values = [
    data.nama,
    data.nama_panggilan, // 🟢 field baru
    data.jabatan,
    data.foto,
    data.kutipan,
    data.instagram,
    data.linkedin,
    data.status || 'aktif',
    data.periode,
    data.divisi_id,
  ];
  return dbPool.execute(sqlQuery, values);
};

// UPDATE
const updatePengurus = (id, data) => {
  const fields = [];
  const values = [];

  if (data.nama) { fields.push('nama = ?'); values.push(data.nama); }
  if (data.nama_panggilan) { fields.push('nama_panggilan = ?'); values.push(data.nama_panggilan); } // 🟢 field baru
  if (data.jabatan) { fields.push('jabatan = ?'); values.push(data.jabatan); }
  if (data.foto) { fields.push('foto = ?'); values.push(data.foto); }
  if (data.kutipan) { fields.push('kutipan = ?'); values.push(data.kutipan); }
  if (data.instagram) { fields.push('instagram = ?'); values.push(data.instagram); }
  if (data.linkedin) { fields.push('linkedin = ?'); values.push(data.linkedin); }
  if (data.status) { fields.push('status = ?'); values.push(data.status); }
  if (data.periode) { fields.push('periode = ?'); values.push(data.periode); }
  if (data.divisi_id) { fields.push('divisi_id = ?'); values.push(data.divisi_id); }

  if (fields.length === 0) return Promise.resolve([{ affectedRows: 0 }]);

  const sqlQuery = `
    UPDATE pengurus
    SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `;
  values.push(id);
  return dbPool.execute(sqlQuery, values);
};

// DELETE
const deletePengurus = (id) => {
  const sqlQuery = 'DELETE FROM pengurus WHERE id = ?';
  return dbPool.execute(sqlQuery, [id]);
};

module.exports = {
  getAllPengurus,
  getPengurusById,
  createPengurus,
  updatePengurus,
  deletePengurus,
};

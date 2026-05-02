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
    data.nama_panggilan || null,
    data.jabatan,
    data.foto || null,
    data.kutipan || null,
    data.instagram || null,
    data.linkedin || null,
    data.status || 'aktif',
    data.periode,
    data.divisi_id || null,
  ];
  return dbPool.execute(sqlQuery, values);
};

// UPDATE
const updatePengurus = (id, data) => {
  const fields = [];
  const values = [];

  // Update fields if they are present in data
  if (data.nama !== undefined) { fields.push('nama = ?'); values.push(data.nama); }
  if (data.nama_panggilan !== undefined) { fields.push('nama_panggilan = ?'); values.push(data.nama_panggilan || null); }
  if (data.jabatan !== undefined) { fields.push('jabatan = ?'); values.push(data.jabatan); }
  if (data.foto !== undefined) { fields.push('foto = ?'); values.push(data.foto || null); }
  if (data.kutipan !== undefined) { fields.push('kutipan = ?'); values.push(data.kutipan || null); }
  if (data.instagram !== undefined) { fields.push('instagram = ?'); values.push(data.instagram || null); }
  if (data.linkedin !== undefined) { fields.push('linkedin = ?'); values.push(data.linkedin || null); }
  if (data.status !== undefined) { fields.push('status = ?'); values.push(data.status); }
  if (data.periode !== undefined) { fields.push('periode = ?'); values.push(data.periode); }
  if (data.divisi_id !== undefined) { fields.push('divisi_id = ?'); values.push(data.divisi_id || null); }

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

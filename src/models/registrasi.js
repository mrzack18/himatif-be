const dbPool = require('../config/database');

// READ ALL
const getAllRegistrasi = () => {
    const sqlQuery = `
    SELECT * FROM registrasi_anggota
    ORDER BY created_at DESC;
  `;
    return dbPool.execute(sqlQuery);
};

// READ BY ID
const getRegistrasiById = (id) => {
    const sqlQuery = `SELECT * FROM registrasi_anggota WHERE id = ?;`;
    return dbPool.execute(sqlQuery, [id]);
};

// CREATE
const createRegistrasi = (data) => {
    const sqlQuery = `
    INSERT INTO registrasi_anggota (
      nama_lengkap,
      nim,
      angkatan,
      kelas,
      email,
      no_whatsapp,
      alasan_bergabung
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
    const values = [
        data.nama_lengkap,
        data.nim,
        data.angkatan,
        data.kelas,
        data.email,
        data.no_whatsapp,
        data.alasan_bergabung,
    ];
    return dbPool.execute(sqlQuery, values);
};

// UPDATE
const updateRegistrasi = (id, data) => {
    const fields = [];
    const values = [];

    if (data.nama_lengkap) { fields.push('nama_lengkap = ?'); values.push(data.nama_lengkap); }
    if (data.nim) { fields.push('nim = ?'); values.push(data.nim); }
    if (data.angkatan) { fields.push('angkatan = ?'); values.push(data.angkatan); }
    if (data.kelas) { fields.push('kelas = ?'); values.push(data.kelas); }
    if (data.email) { fields.push('email = ?'); values.push(data.email); }
    if (data.no_whatsapp) { fields.push('no_whatsapp = ?'); values.push(data.no_whatsapp); }
    if (data.alasan_bergabung) { fields.push('alasan_bergabung = ?'); values.push(data.alasan_bergabung); }
    if (data.status) { fields.push('status = ?'); values.push(data.status); }

    if (fields.length === 0) return Promise.resolve([{ affectedRows: 0 }]);

    const sqlQuery = `
    UPDATE registrasi_anggota
    SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `;
    values.push(id);
    return dbPool.execute(sqlQuery, values);
};

// DELETE
const deleteRegistrasi = (id) => {
    const sqlQuery = 'DELETE FROM registrasi_anggota WHERE id = ?';
    return dbPool.execute(sqlQuery, [id]);
};

module.exports = {
    getAllRegistrasi,
    getRegistrasiById,
    createRegistrasi,
    updateRegistrasi,
    deleteRegistrasi,
};

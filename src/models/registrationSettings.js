const dbPool = require('../config/database');

// Get registration settings
const getSettings = () => {
    const sqlQuery = `SELECT * FROM registration_settings ORDER BY id DESC LIMIT 1;`;
    return dbPool.execute(sqlQuery);
};

// Update registration settings
const updateSettings = (data) => {
    const sqlQuery = `
    UPDATE registration_settings 
    SET registration_open = ?, 
        registration_close = ?, 
        is_active = ?,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = 1;
  `;
    const values = [
        data.registration_open,
        data.registration_close,
        data.is_active ? 1 : 0
    ];
    return dbPool.execute(sqlQuery, values);
};

// Create initial settings if not exists
const createInitialSettings = (data) => {
    const sqlQuery = `
    INSERT INTO registration_settings (registration_open, registration_close, is_active)
    VALUES (?, ?, ?)
    ON DUPLICATE KEY UPDATE id=id;
  `;
    const values = [
        data.registration_open,
        data.registration_close,
        data.is_active ? 1 : 0
    ];
    return dbPool.execute(sqlQuery, values);
};

// Check if registration is currently open
const isRegistrationOpen = async () => {
    const sqlQuery = `
    SELECT 
        *,
        NOW() >= registration_open AND NOW() <= registration_close AND is_active = 1 AS is_open
    FROM registration_settings 
    ORDER BY id DESC 
    LIMIT 1;
  `;
    const [rows] = await dbPool.execute(sqlQuery);
    if (rows.length === 0) {
        return { isOpen: false, settings: null };
    }
    return {
        isOpen: rows[0].is_open === 1,
        settings: rows[0]
    };
};

module.exports = {
    getSettings,
    updateSettings,
    createInitialSettings,
    isRegistrationOpen,
};

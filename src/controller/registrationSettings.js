const registrationSettingsModel = require("../models/registrationSettings");

// GET Settings (protected - admin only)
const getSettings = async (req, res) => {
    try {
        const [data] = await registrationSettingsModel.getSettings();
        if (data.length === 0) {
            return res.json({
                message: "No settings found",
                data: null,
            });
        }
        res.json({
            message: "Get registration settings success",
            data: data[0],
        });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

// UPDATE Settings (protected - admin only)
const updateSettings = async (req, res) => {
    try {
        const { registration_open, registration_close, is_active } = req.body;

        // Validate required fields
        if (!registration_open || !registration_close) {
            return res.status(400).json({
                message: "Tanggal buka dan tutup pendaftaran wajib diisi"
            });
        }

        // Validate dates
        const openDate = new Date(registration_open);
        const closeDate = new Date(registration_close);

        if (closeDate <= openDate) {
            return res.status(400).json({
                message: "Tanggal tutup harus setelah tanggal buka"
            });
        }

        // Check if settings exist
        const [existing] = await registrationSettingsModel.getSettings();

        if (existing.length === 0) {
            // Create initial settings
            await registrationSettingsModel.createInitialSettings({
                registration_open,
                registration_close,
                is_active: is_active !== undefined ? is_active : true
            });
        } else {
            // Update existing settings
            await registrationSettingsModel.updateSettings({
                registration_open,
                registration_close,
                is_active: is_active !== undefined ? is_active : true
            });
        }

        res.json({ message: "Pengaturan pendaftaran berhasil diperbarui" });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

// CHECK Registration Status (public)
const checkStatus = async (req, res) => {
    try {
        const result = await registrationSettingsModel.isRegistrationOpen();

        if (!result.settings) {
            return res.json({
                message: "Registration status",
                data: {
                    is_open: false,
                    status: "not_configured",
                    message: "Pendaftaran belum dikonfigurasi"
                }
            });
        }

        const now = new Date();
        const openDate = new Date(result.settings.registration_open);
        const closeDate = new Date(result.settings.registration_close);

        let status, message;

        if (!result.settings.is_active) {
            status = "inactive";
            message = "Pendaftaran sedang tidak aktif";
        } else if (now < openDate) {
            status = "not_started";
            message = `Pendaftaran akan dibuka pada ${openDate.toLocaleDateString('id-ID', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })}`;
        } else if (now > closeDate) {
            status = "closed";
            message = `Pendaftaran telah ditutup pada ${closeDate.toLocaleDateString('id-ID', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })}`;
        } else {
            status = "open";
            message = `Pendaftaran dibuka hingga ${closeDate.toLocaleDateString('id-ID', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })}`;
        }

        res.json({
            message: "Registration status",
            data: {
                is_open: result.isOpen,
                status,
                message,
                registration_open: result.settings.registration_open,
                registration_close: result.settings.registration_close,
                is_active: result.settings.is_active
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

module.exports = {
    getSettings,
    updateSettings,
    checkStatus,
};

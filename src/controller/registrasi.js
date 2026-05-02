const registrasiModel = require("../models/registrasi");
const registrationSettingsModel = require("../models/registrationSettings");

// GET ALL
const getAllRegistrasi = async (req, res) => {
    try {
        const [data] = await registrasiModel.getAllRegistrasi();
        res.json({
            message: "Get all registrasi success",
            data,
        });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

// GET BY ID
const getRegistrasiById = async (req, res) => {
    const { id } = req.params;
    try {
        const [data] = await registrasiModel.getRegistrasiById(id);
        if (data.length === 0)
            return res.status(404).json({ message: "Data not found" });

        res.json({
            message: "Get registrasi by ID success",
            data: data[0],
        });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

// CREATE
const createRegistrasi = async (req, res) => {
    try {
        // Check if registration is open
        const registrationStatus = await registrationSettingsModel.isRegistrationOpen();
        if (!registrationStatus.isOpen) {
            return res.status(403).json({
                message: "Pendaftaran sedang tidak dibuka. Silakan cek kembali jadwal pendaftaran."
            });
        }

        const { nama_lengkap, nim, angkatan, kelas, email, no_whatsapp, alasan_bergabung } = req.body;

        // Validate required fields
        if (!nama_lengkap || !nim || !angkatan || !kelas || !email || !no_whatsapp || !alasan_bergabung) {
            return res.status(400).json({ message: "All fields are required" });
        }

        await registrasiModel.createRegistrasi(req.body);
        res.status(201).json({
            success: true,
            message: "Registrasi berhasil dikirim"
        });
    } catch (error) {
        // Handle duplicate entry errors
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ message: "Nim & email Ini Sudah Terdaftar" });
        }
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

// UPDATE
const updateRegistrasi = async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await registrasiModel.updateRegistrasi(id, req.body);
        if (result.affectedRows === 0)
            return res.status(404).json({ message: "No data updated" });

        res.json({ message: "Update registrasi success" });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ message: "Nim & email Ini Sudah Terdaftar" });
        }
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

// DELETE
const deleteRegistrasi = async (req, res) => {
    const { id } = req.params;
    try {
        const [existingData] = await registrasiModel.getRegistrasiById(id);
        if (existingData.length === 0)
            return res.status(404).json({ message: "Data not found" });

        const [result] = await registrasiModel.deleteRegistrasi(id);
        if (result.affectedRows === 0)
            return res.status(404).json({ message: "Data not found" });

        res.json({ message: "Delete registrasi success" });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

module.exports = {
    getAllRegistrasi,
    getRegistrasiById,
    createRegistrasi,
    updateRegistrasi,
    deleteRegistrasi,
};

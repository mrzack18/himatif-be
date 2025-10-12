const express = require("express");
const divisiController = require("../controller/divisi");

const router = express.Router();

// READ
router.get("/", divisiController.getAllDivisi);
router.get("/:id", divisiController.getDivisiById);

// CREATE
router.post("/", divisiController.createDivisi);

// UPDATE
router.put("/:id", divisiController.updateDivisi);

// DELETE
router.delete("/:id", divisiController.deleteDivisi);

module.exports = router;

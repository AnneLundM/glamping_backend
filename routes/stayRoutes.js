const express = require("express");

// En Router samler ruterne for stays for sig.
const router = express.Router();

// Henter handler-funktionerne, der indeholder logikken for hver rute.
const {
  getAllStays,
  getStayById,
  createStay,
  updateStay,
  deleteStay,
} = require("../handlers/stayHandler");

// GET henter, POST opretter, PUT opdaterer, DELETE sletter.
router.get("/stays", getAllStays);
router.get("/stay/:id", getStayById);
router.post("/stay", createStay);
router.put("/stay/:id", updateStay);
router.delete("/stay/:id", deleteStay);

// Vi eksporterer routeren, så server.js kan bruge den.
module.exports = router;

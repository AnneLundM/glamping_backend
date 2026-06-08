const express = require("express");

// En Router samler ruterne for reviews for sig.
const router = express.Router();

// Henter handler-funktionerne, der indeholder logikken for hver rute.
const {
  getAllReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
} = require("../handlers/reviewHandler");

// GET henter, POST opretter, PUT opdaterer, DELETE sletter.
router.get("/reviews", getAllReviews);
router.get("/review/:id", getReviewById);
router.post("/review", createReview);
router.put("/review/:id", updateReview);
router.delete("/review/:id", deleteReview);

// Vi eksporterer routeren, så server.js kan bruge den.
module.exports = router;

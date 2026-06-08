const express = require("express");

// En Router samler ruterne for activities for sig, så server.js holdes ren.
const router = express.Router();

// Henter handler-funktionerne, der indeholder logikken for hver rute.
const {
  getAllActivities,
  getActivityById,
  createActivity,
  updateActivity,
  deleteActivity,
} = require("../handlers/activityHandler");

// HTTP-metoderne: GET henter, POST opretter, PUT opdaterer, DELETE sletter.
router.get("/activities", getAllActivities);
// ":id" er en dynamisk parameter, der læses via req.params.id.
router.get("/activity/:id", getActivityById);
router.post("/activity", createActivity);
router.put("/activity/:id", updateActivity);
router.delete("/activity/:id", deleteActivity);

// Vi eksporterer routeren, så server.js kan bruge den.
module.exports = router;

const express = require("express");

// FORKLAR: Hvad er en express.Router(), og hvorfor laver vi en?
const router = express.Router();

// FORKLAR: Hvad sker der her? Hvor kommer disse funktioner fra?
const {
  getAllActivities,
  getActivityById,
  createActivity,
  updateActivity,
  deleteActivity,
} = require("../handlers/activityHandler");

// FORKLAR: Hvad er forskellen på get, post, put og delete?
router.get("/activities", getAllActivities);
// FORKLAR: Hvad betyder ":id" i adressen herunder?
router.get("/activity/:id", getActivityById);
router.post("/activity", createActivity);
router.put("/activity/:id", updateActivity);
router.delete("/activity/:id", deleteActivity);

// Vi eksporterer routeren, så server.js kan bruge den.
module.exports = router;

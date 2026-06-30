const express = require("express");

const {
  getDoctors,
} = require("../controllers/doctorController");

const router = express.Router();

// GET all doctors
router.get("/", getDoctors);

module.exports = router;
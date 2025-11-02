const express = require("express");
const router = express.Router();
const hospitalsController = require("../Controllers/assist.controllers.js");

// Use hospitals.hospitals because you exported an object { hospitals }
router.get("/hospitals", hospitalsController.hospitals);

module.exports = router;

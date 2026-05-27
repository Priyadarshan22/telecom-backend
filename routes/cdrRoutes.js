const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { getCDRRecords } = require("../controllers/cdrController");

router.get("/", authMiddleware, getCDRRecords);

module.exports = router;
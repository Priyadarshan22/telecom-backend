const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  totalCalls,
  totalDuration
} = require("../controllers/analyticsController");

router.get(
  "/total-calls",
  authMiddleware,
  totalCalls
);

router.get(
  "/total-duration",
  authMiddleware,
  totalDuration
);

module.exports = router;
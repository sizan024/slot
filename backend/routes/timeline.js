const express = require("express");
const router = express.Router();

const {
  saveTimeline,
  getTimeline,
} = require("../controllers/timelineController");

router.post("/", saveTimeline);
router.get("/", getTimeline);

module.exports = router;

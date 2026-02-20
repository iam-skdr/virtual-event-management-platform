const express = require("express");
const EventController = require("../controllers/eventController");
const { authenticateToken } = require("../middleware/auth");

const router = express.Router();

/**
 * @route   GET /api/users/events
 * @desc    Get user's registered and organized events
 * @access  Private
 */
router.get("/events", authenticateToken, EventController.getUserEvents);

module.exports = router;

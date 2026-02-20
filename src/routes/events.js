const express = require("express");
const EventController = require("../controllers/eventController");
const { authenticateToken, requireRole } = require("../middleware/auth");
const {
  validateEventCreation,
  validateEventUpdate,
} = require("../middleware/validation");
const { USER_ROLES } = require("../utils/constants");

const router = express.Router();

/**
 * @route   GET /api/events
 * @desc    Get all events with optional filters
 * @access  Public
 * @query   ?upcoming=true&past=false&search=keyword&organizer=userId
 */
router.get("/", EventController.getAllEvents);

/**
 * @route   GET /api/events/stats
 * @desc    Get event and user statistics
 * @access  Private (Organizers only)
 */
router.get(
  "/stats",
  authenticateToken,
  requireRole(USER_ROLES.ORGANIZER),
  EventController.getEventStats,
);

/**
 * @route   GET /api/events/:id
 * @desc    Get event by ID
 * @access  Public
 */
router.get("/:id", EventController.getEventById);

/**
 * @route   POST /api/events
 * @desc    Create a new event
 * @access  Private (Organizers only)
 */
router.post(
  "/",
  authenticateToken,
  requireRole(USER_ROLES.ORGANIZER),
  validateEventCreation,
  EventController.createEvent,
);

/**
 * @route   PUT /api/events/:id
 * @desc    Update an event
 * @access  Private (Event organizer only)
 */
router.put(
  "/:id",
  authenticateToken,
  requireRole(USER_ROLES.ORGANIZER),
  validateEventUpdate,
  EventController.updateEvent,
);

/**
 * @route   DELETE /api/events/:id
 * @desc    Delete an event
 * @access  Private (Event organizer only)
 */
router.delete(
  "/:id",
  authenticateToken,
  requireRole(USER_ROLES.ORGANIZER),
  EventController.deleteEvent,
);

/**
 * @route   POST /api/events/:id/register
 * @desc    Register for an event
 * @access  Private
 */
router.post(
  "/:id/register",
  authenticateToken,
  EventController.registerForEvent,
);

/**
 * @route   DELETE /api/events/:id/unregister
 * @desc    Unregister from an event
 * @access  Private
 */
router.delete(
  "/:id/unregister",
  authenticateToken,
  EventController.unregisterFromEvent,
);

module.exports = router;

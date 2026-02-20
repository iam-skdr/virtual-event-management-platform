const { body, validationResult } = require("express-validator");
const { formatResponse } = require("../utils/helpers");
const {
  HTTP_STATUS,
  ERROR_MESSAGES,
  USER_ROLES,
} = require("../utils/constants");

// Handle validation results
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res
      .status(HTTP_STATUS.BAD_REQUEST)
      .json(
        formatResponse(
          false,
          ERROR_MESSAGES.VALIDATION_ERROR,
          null,
          errors.array(),
        ),
      );
  }
  next();
};

// User registration validation
const validateUserRegistration = [
  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2 and 50 characters"),

  body("email")
    .isEmail()
    .withMessage("Valid email is required")
    .normalizeEmail(),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage(
      "Password must contain at least one uppercase letter, one lowercase letter, and one number",
    ),

  body("role")
    .optional()
    .isIn([USER_ROLES.ORGANIZER, USER_ROLES.ATTENDEE])
    .withMessage("Role must be either organizer or attendee"),

  handleValidationErrors,
];

// User login validation
const validateUserLogin = [
  body("email")
    .isEmail()
    .withMessage("Valid email is required")
    .normalizeEmail(),

  body("password").notEmpty().withMessage("Password is required"),

  handleValidationErrors,
];

// Event creation validation
const validateEventCreation = [
  body("title")
    .notEmpty()
    .withMessage("Event title is required")
    .isLength({ min: 3, max: 100 })
    .withMessage("Event title must be between 3 and 100 characters"),

  body("description")
    .notEmpty()
    .withMessage("Event description is required")
    .isLength({ min: 10, max: 500 })
    .withMessage("Event description must be between 10 and 500 characters"),

  body("date")
    .isISO8601()
    .withMessage("Valid date is required (YYYY-MM-DD format)")
    .custom((value) => {
      const eventDate = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (eventDate < today) {
        throw new Error("Event date must be in the future");
      }
      return true;
    }),

  body("time")
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage("Valid time is required (HH:MM format)"),

  body("duration")
    .isInt({ min: 15, max: 720 })
    .withMessage("Duration must be between 15 and 720 minutes"),

  body("maxParticipants")
    .optional()
    .isInt({ min: 1, max: 1000 })
    .withMessage("Maximum participants must be between 1 and 1000"),

  handleValidationErrors,
];

// Event update validation (similar to creation but all fields optional)
const validateEventUpdate = [
  body("title")
    .optional()
    .isLength({ min: 3, max: 100 })
    .withMessage("Event title must be between 3 and 100 characters"),

  body("description")
    .optional()
    .isLength({ min: 10, max: 500 })
    .withMessage("Event description must be between 10 and 500 characters"),

  body("date")
    .optional()
    .isISO8601()
    .withMessage("Valid date is required (YYYY-MM-DD format)")
    .custom((value) => {
      if (value) {
        const eventDate = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (eventDate < today) {
          throw new Error("Event date must be in the future");
        }
      }
      return true;
    }),

  body("time")
    .optional()
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage("Valid time is required (HH:MM format)"),

  body("duration")
    .optional()
    .isInt({ min: 15, max: 720 })
    .withMessage("Duration must be between 15 and 720 minutes"),

  body("maxParticipants")
    .optional()
    .isInt({ min: 1, max: 1000 })
    .withMessage("Maximum participants must be between 1 and 1000"),

  handleValidationErrors,
];

// User profile update validation
const validateProfileUpdate = [
  body("name")
    .optional()
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2 and 50 characters"),

  body("email")
    .optional()
    .isEmail()
    .withMessage("Valid email is required")
    .normalizeEmail(),

  handleValidationErrors,
];

module.exports = {
  validateUserRegistration,
  validateUserLogin,
  validateEventCreation,
  validateEventUpdate,
  validateProfileUpdate,
  handleValidationErrors,
};

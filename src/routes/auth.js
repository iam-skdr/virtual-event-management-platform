const express = require("express");
const AuthController = require("../controllers/authController");
const {
  validateUserRegistration,
  validateUserLogin,
  validateProfileUpdate,
} = require("../middleware/validation");
const { authenticateToken } = require("../middleware/auth");

const router = express.Router();

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 */
router.post("/register", validateUserRegistration, AuthController.register);

/**
 * @route   POST /api/auth/login
 * @desc    Login user
 * @access  Public
 */
router.post("/login", validateUserLogin, AuthController.login);

/**
 * @route   GET /api/auth/profile
 * @desc    Get user profile
 * @access  Private
 */
router.get("/profile", authenticateToken, AuthController.getProfile);

/**
 * @route   PUT /api/auth/profile
 * @desc    Update user profile
 * @access  Private
 */
router.put(
  "/profile",
  authenticateToken,
  validateProfileUpdate,
  AuthController.updateProfile,
);

module.exports = router;

const AuthService = require("../services/authService");
const EmailService = require("../services/emailService");
const { formatResponse } = require("../utils/helpers");

class AuthController {
  static async register(req, res) {
    try {
      const result = await AuthService.registerUser(req.body);

      if (result.success) {
        // Send welcome email (don't wait for it)
        EmailService.sendWelcomeEmail(result.data.user).catch((err) => {
          console.warn("Failed to send welcome email:", err.message);
        });
      }

      res
        .status(result.statusCode)
        .json(formatResponse(result.success, result.message, result.data));
    } catch (error) {
      res
        .status(500)
        .json(
          formatResponse(false, "Registration failed", null, [error.message]),
        );
    }
  }

  static async login(req, res) {
    try {
      const { email, password } = req.body;
      const result = await AuthService.loginUser(email, password);

      res
        .status(result.statusCode)
        .json(formatResponse(result.success, result.message, result.data));
    } catch (error) {
      res
        .status(500)
        .json(formatResponse(false, "Login failed", null, [error.message]));
    }
  }

  static async getProfile(req, res) {
    try {
      const result = AuthService.getUserProfile(req.user.id);

      res
        .status(result.statusCode)
        .json(formatResponse(result.success, result.message, result.data));
    } catch (error) {
      res
        .status(500)
        .json(
          formatResponse(false, "Failed to get profile", null, [error.message]),
        );
    }
  }

  static async updateProfile(req, res) {
    try {
      const result = await AuthService.updateUserProfile(req.user.id, req.body);

      res
        .status(result.statusCode)
        .json(formatResponse(result.success, result.message, result.data));
    } catch (error) {
      res
        .status(500)
        .json(
          formatResponse(false, "Profile update failed", null, [error.message]),
        );
    }
  }
}

module.exports = AuthController;

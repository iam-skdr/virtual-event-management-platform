const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { UserModel } = require("../models/User");
const config = require("../config/config");
const { sanitizeUser } = require("../utils/helpers");

class AuthService {
  static async hashPassword(password) {
    const saltRounds = 12;
    return await bcrypt.hash(password, saltRounds);
  }

  static async comparePassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }

  static generateToken(userId) {
    return jwt.sign({ userId }, config.JWT.SECRET, {
      expiresIn: config.JWT.EXPIRES_IN,
    });
  }

  static async registerUser(userData) {
    try {
      // Check if user already exists
      if (UserModel.exists(userData.email)) {
        return {
          success: false,
          message: "User already exists",
          statusCode: 409,
        };
      }

      // Hash password
      const hashedPassword = await this.hashPassword(userData.password);

      // Create user
      const user = UserModel.create({
        ...userData,
        password: hashedPassword,
      });

      // Generate token
      const token = this.generateToken(user.id);

      return {
        success: true,
        message: "User registered successfully",
        data: {
          user: sanitizeUser(user),
          token,
        },
        statusCode: 201,
      };
    } catch (error) {
      return {
        success: false,
        message: "Registration failed",
        error: error.message,
        statusCode: 500,
      };
    }
  }

  static async loginUser(email, password) {
    try {
      // Find user by email
      const user = UserModel.findByEmail(email);
      if (!user) {
        return {
          success: false,
          message: "Invalid email or password",
          statusCode: 401,
        };
      }

      // Check password
      const isPasswordValid = await this.comparePassword(
        password,
        user.password,
      );
      if (!isPasswordValid) {
        return {
          success: false,
          message: "Invalid email or password",
          statusCode: 401,
        };
      }

      // Generate token
      const token = this.generateToken(user.id);

      return {
        success: true,
        message: "Login successful",
        data: {
          user: sanitizeUser(user),
          token,
        },
        statusCode: 200,
      };
    } catch (error) {
      return {
        success: false,
        message: "Login failed",
        error: error.message,
        statusCode: 500,
      };
    }
  }

  static async updateUserProfile(userId, updateData) {
    try {
      const user = UserModel.findById(userId);
      if (!user) {
        return {
          success: false,
          message: "User not found",
          statusCode: 404,
        };
      }

      // Check if email is being updated and if it already exists
      if (updateData.email && updateData.email !== user.email) {
        if (UserModel.findByEmail(updateData.email)) {
          return {
            success: false,
            message: "Email already exists",
            statusCode: 409,
          };
        }
      }

      const updatedUser = UserModel.update(userId, updateData);

      return {
        success: true,
        message: "Profile updated successfully",
        data: { user: sanitizeUser(updatedUser) },
        statusCode: 200,
      };
    } catch (error) {
      return {
        success: false,
        message: "Profile update failed",
        error: error.message,
        statusCode: 500,
      };
    }
  }

  static getUserProfile(userId) {
    try {
      const user = UserModel.findById(userId);
      if (!user) {
        return {
          success: false,
          message: "User not found",
          statusCode: 404,
        };
      }

      return {
        success: true,
        data: { user: sanitizeUser(user) },
        statusCode: 200,
      };
    } catch (error) {
      return {
        success: false,
        message: "Failed to get user profile",
        error: error.message,
        statusCode: 500,
      };
    }
  }
}

module.exports = AuthService;

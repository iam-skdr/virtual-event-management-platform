const jwt = require("jsonwebtoken");
const config = require("../config/config");
const { UserModel } = require("../models/User");
const { formatResponse } = require("../utils/helpers");
const { HTTP_STATUS, ERROR_MESSAGES } = require("../utils/constants");

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

  if (!token) {
    return res
      .status(HTTP_STATUS.UNAUTHORIZED)
      .json(formatResponse(false, ERROR_MESSAGES.UNAUTHORIZED));
  }

  jwt.verify(token, config.JWT.SECRET, (err, decoded) => {
    if (err) {
      return res
        .status(HTTP_STATUS.UNAUTHORIZED)
        .json(formatResponse(false, ERROR_MESSAGES.INVALID_TOKEN));
    }

    // Get user from decoded token
    const user = UserModel.findById(decoded.userId);
    if (!user) {
      return res
        .status(HTTP_STATUS.UNAUTHORIZED)
        .json(formatResponse(false, ERROR_MESSAGES.USER_NOT_FOUND));
    }

    req.user = user;
    next();
  });
};

const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res
        .status(HTTP_STATUS.UNAUTHORIZED)
        .json(formatResponse(false, ERROR_MESSAGES.UNAUTHORIZED));
    }

    if (Array.isArray(roles) && !roles.includes(req.user.role)) {
      return res
        .status(HTTP_STATUS.FORBIDDEN)
        .json(formatResponse(false, ERROR_MESSAGES.FORBIDDEN));
    }

    if (typeof roles === "string" && req.user.role !== roles) {
      return res
        .status(HTTP_STATUS.FORBIDDEN)
        .json(formatResponse(false, ERROR_MESSAGES.FORBIDDEN));
    }

    next();
  };
};

module.exports = {
  authenticateToken,
  requireRole,
};

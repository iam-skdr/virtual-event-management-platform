module.exports = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || "development",

  JWT: {
    SECRET:
      process.env.JWT_SECRET ||
      "your_super_secret_jwt_key_here_change_in_production",
    EXPIRES_IN: process.env.JWT_EXPIRES_IN || "24h",
  },

  EMAIL: {
    HOST: process.env.EMAIL_HOST || "smtp.gmail.com",
    PORT: process.env.EMAIL_PORT || 587,
    USER: process.env.EMAIL_USER || "",
    PASS: process.env.EMAIL_PASS || "",
    FROM:
      process.env.EMAIL_FROM ||
      process.env.EMAIL_USER ||
      "noreply@eventmanagement.com",
  },

  RATE_LIMIT: {
    WINDOW_MS: 15 * 60 * 1000, // 15 minutes
    MAX_REQUESTS: 100, // limit each IP to 100 requests per windowMs
  },

  CORS: {
    ORIGIN: process.env.CORS_ORIGIN || "*",
    METHODS: ["GET", "POST", "PUT", "DELETE"],
    ALLOWED_HEADERS: ["Content-Type", "Authorization"],
  },
};

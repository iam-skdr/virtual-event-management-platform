const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const config = require("./config/config");

const app = express();

// Security middleware
app.use(helmet());
app.use(
  cors({
    origin: config.CORS.ORIGIN,
    methods: config.CORS.METHODS,
    allowedHeaders: config.CORS.ALLOWED_HEADERS,
  }),
);

// Rate limiting
const limiter = rateLimit({
  windowMs: config.RATE_LIMIT.WINDOW_MS,
  max: config.RATE_LIMIT.MAX_REQUESTS,
  message: {
    success: false,
    message: "Too many requests from this IP, please try again later.",
  },
});
app.use(limiter);

// Body parsing middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Virtual Event Management API is running",
    timestamp: new Date().toISOString(),
    environment: config.NODE_ENV,
  });
});

// Import routes
const authRoutes = require("./routes/auth");
const eventRoutes = require("./routes/events");
const userRoutes = require("./routes/users");

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/users", userRoutes);

app.get("/api", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to Virtual Event Management API",
    version: "1.0.0",
    endpoints: {
      auth: {
        register: "POST /api/auth/register",
        login: "POST /api/auth/login",
        profile: "GET /api/auth/profile",
        updateProfile: "PUT /api/auth/profile",
      },
      events: {
        getAll: "GET /api/events",
        getById: "GET /api/events/:id",
        create: "POST /api/events (organizers only)",
        update: "PUT /api/events/:id (organizers only)",
        delete: "DELETE /api/events/:id (organizers only)",
        register: "POST /api/events/:id/register",
        unregister: "DELETE /api/events/:id/unregister",
        stats: "GET /api/events/stats (organizers only)",
      },
      users: {
        getUserEvents: "GET /api/users/events",
      },
    },
  });
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Error handler
app.use((error, req, res, next) => {
  console.error("Error:", error);
  res.status(500).json({
    success: false,
    message: "Internal server error",
    ...(config.NODE_ENV === "development" && { error: error.message }),
  });
});

const PORT = config.PORT;

app.listen(PORT, () => {
  console.log(`🚀 Virtual Event Management API is running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`📋 API info: http://localhost:${PORT}/api`);
  console.log(`🌍 Environment: ${config.NODE_ENV}`);
});

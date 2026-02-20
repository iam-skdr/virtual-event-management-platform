const request = require("supertest");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

// Import routes and middleware
const authRoutes = require("../src/routes/auth");
const eventRoutes = require("../src/routes/events");
const userRoutes = require("../src/routes/users");

// Create test app
const createTestApp = () => {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Routes
  app.use("/api/auth", authRoutes);
  app.use("/api/events", eventRoutes);
  app.use("/api/users", userRoutes);

  // Health check
  app.get("/health", (req, res) => {
    res.json({ success: true, message: "Test API is running" });
  });

  // Error handler
  app.use((error, req, res, next) => {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  });

  return app;
};

describe("Virtual Event Management API", () => {
  let app;
  let organizerToken;
  let attendeeToken;
  let eventId;

  beforeEach(() => {
    app = createTestApp();
  });

  describe("Authentication", () => {
    test("should register a new organizer", async () => {
      const userData = {
        name: "Test Organizer",
        email: "organizer@test.com",
        password: "Password123",
        role: "organizer",
      };

      const response = await request(app)
        .post("/api/auth/register")
        .send(userData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.user.email).toBe(userData.email);
      expect(response.body.data.user.role).toBe("organizer");
      expect(response.body.data.token).toBeDefined();
      expect(response.body.data.user.password).toBeUndefined();

      organizerToken = response.body.data.token;
    });

    test("should register a new attendee", async () => {
      const userData = {
        name: "Test Attendee",
        email: "attendee@test.com",
        password: "Password123",
        role: "attendee",
      };

      const response = await request(app)
        .post("/api/auth/register")
        .send(userData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.user.role).toBe("attendee");

      attendeeToken = response.body.data.token;
    });

    test("should not register user with existing email", async () => {
      const userData = {
        name: "Another User",
        email: "organizer@test.com",
        password: "Password123",
      };

      await request(app).post("/api/auth/register").send(userData).expect(409);
    });

    test("should login with valid credentials", async () => {
      const loginData = {
        email: "organizer@test.com",
        password: "Password123",
      };

      const response = await request(app)
        .post("/api/auth/login")
        .send(loginData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.token).toBeDefined();
    });

    test("should not login with invalid credentials", async () => {
      const loginData = {
        email: "organizer@test.com",
        password: "WrongPassword",
      };

      await request(app).post("/api/auth/login").send(loginData).expect(401);
    });

    test("should get user profile with valid token", async () => {
      const response = await request(app)
        .get("/api/auth/profile")
        .set("Authorization", `Bearer ${organizerToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.user.email).toBe("organizer@test.com");
    });

    test("should not get profile without token", async () => {
      await request(app).get("/api/auth/profile").expect(401);
    });
  });

  describe("Event Management", () => {
    test("should create event as organizer", async () => {
      const eventData = {
        title: "Test Conference",
        description: "A test conference for unit testing",
        date: "2026-12-31",
        time: "10:00",
        duration: 120,
        maxParticipants: 50,
      };

      const response = await request(app)
        .post("/api/events")
        .set("Authorization", `Bearer ${organizerToken}`)
        .send(eventData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.event.title).toBe(eventData.title);
      expect(response.body.data.event.participants).toEqual([]);

      eventId = response.body.data.event.id;
    });

    test("should not create event as attendee", async () => {
      const eventData = {
        title: "Unauthorized Event",
        description: "This should fail",
        date: "2026-12-31",
        time: "10:00",
        duration: 120,
      };

      await request(app)
        .post("/api/events")
        .set("Authorization", `Bearer ${attendeeToken}`)
        .send(eventData)
        .expect(403);
    });

    test("should get all events", async () => {
      const response = await request(app).get("/api/events").expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.events).toBeDefined();
      expect(response.body.data.count).toBeGreaterThan(0);
    });

    test("should get event by ID", async () => {
      const response = await request(app)
        .get(`/api/events/${eventId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.event.title).toBe("Test Conference");
      expect(response.body.data.event.organizer).toBeDefined();
    });

    test("should register for event as attendee", async () => {
      const response = await request(app)
        .post(`/api/events/${eventId}/register`)
        .set("Authorization", `Bearer ${attendeeToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.event.participants).toHaveLength(1);
    });

    test("should not register twice for same event", async () => {
      await request(app)
        .post(`/api/events/${eventId}/register`)
        .set("Authorization", `Bearer ${attendeeToken}`)
        .expect(400);
    });

    test("should unregister from event", async () => {
      const response = await request(app)
        .delete(`/api/events/${eventId}/unregister`)
        .set("Authorization", `Bearer ${attendeeToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.event.participants).toHaveLength(0);
    });

    test("should update event as organizer", async () => {
      const updateData = {
        title: "Updated Conference Title",
      };

      const response = await request(app)
        .put(`/api/events/${eventId}`)
        .set("Authorization", `Bearer ${organizerToken}`)
        .send(updateData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.event.title).toBe(updateData.title);
    });

    test("should delete event as organizer", async () => {
      const response = await request(app)
        .delete(`/api/events/${eventId}`)
        .set("Authorization", `Bearer ${organizerToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
    });
  });

  describe("User Events", () => {
    test("should get user events", async () => {
      const response = await request(app)
        .get("/api/users/events")
        .set("Authorization", `Bearer ${organizerToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.registeredEvents).toBeDefined();
      expect(response.body.data.organizedEvents).toBeDefined();
    });
  });

  describe("Validation", () => {
    test("should validate required fields for registration", async () => {
      const response = await request(app)
        .post("/api/auth/register")
        .send({})
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.errors).toBeDefined();
    });

    test("should validate email format", async () => {
      const userData = {
        name: "Test User",
        email: "invalid-email",
        password: "Password123",
      };

      const response = await request(app)
        .post("/api/auth/register")
        .send(userData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    test("should validate password strength", async () => {
      const userData = {
        name: "Test User",
        email: "test@example.com",
        password: "weak",
      };

      const response = await request(app)
        .post("/api/auth/register")
        .send(userData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });
});

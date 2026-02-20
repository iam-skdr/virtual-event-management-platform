const request = require("supertest");
const express = require("express");

// Create a simple test app for testing
const createTestApp = () => {
  const app = express();
  app.use(express.json());

  app.get("/health", (req, res) => {
    res.json({
      success: true,
      message: "Test API is running",
    });
  });

  return app;
};

describe("Basic API Setup", () => {
  let app;

  beforeEach(() => {
    app = createTestApp();
  });

  test("should respond with health check", async () => {
    const response = await request(app).get("/health").expect(200);

    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Test API is running");
  });

  test("should handle JSON requests", async () => {
    app.post("/test", (req, res) => {
      res.json({ received: req.body });
    });

    const testData = { name: "Test User" };
    const response = await request(app)
      .post("/test")
      .send(testData)
      .expect(200);

    expect(response.body.received).toEqual(testData);
  });
});

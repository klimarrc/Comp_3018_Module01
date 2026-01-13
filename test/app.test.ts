import request from "supertest";
// import supertest request object

import { Response } from "supertest";
// import supertest Response type

import app from "../src/app";
// import express application and server

describe("GET /", () => {
  it("should return Hello, world!", async () => {
    // create GET request to root endpoint
    const response: Response = await request(app).get("/");

    // assert that response status is OK, response text is "Hello, world!"
    expect(response.status).toBe(200);
    expect(response.text).toBe("Hello, world!");
  });
});

app.get("/api/v1/health", (req, res) => {
  res.json({
    status: "OK",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
});

describe("GET /api/v1/health", () => {
  it("should return server health status", async () => {
    const response: Response = await request(app).get("/api/v1/health");
    expect(response.status).toBe(200);
    expect(response.body.status).toBe("OK");
    expect(response.body).toHaveProperty("uptime");
    expect(response.body).toHaveProperty("timestamp");
    expect(response.body).toHaveProperty("version");
  });
});

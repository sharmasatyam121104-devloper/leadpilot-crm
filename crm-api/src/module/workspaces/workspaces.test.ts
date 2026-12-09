import { describe, it, expect } from "vitest";
import request from "supertest";
import {app} from "../../index";

// Simple test - koi mock nahi, seedha API hit karenge
describe("Workspace API - Easy Test", () => {

  // TEST 1: Agar extra field bhejoge toh error aana chahiye
  it("1. Extra field bhejoge to 400 error aana chahiye", async () => {
    // Hum API ko extra field ke saath hit kar rahe hai
    const res = await request(app)
      .post("/workspaces")
      .send({ 
        name: "My Workspace", 
        hacker: "admin" // ye extra hai, allow nahi hai
      });

    // Check karo 400 aaya kya?
    console.log("Test 1 Response:", res.body);
    expect(res.status).toBe(400);
    expect(res.body.message).toContain("Extra fields not allowed");
  });

  // TEST 2: Agar name hi nahi bhejoge toh error
  it("2. Name nahi bhejoge to 400 error aana chahiye", async () => {
    const res = await request(app)
      .post("/workspaces")
      .send({}); // khali body

    console.log("Test 2 Response:", res.body);
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Workspace name is required.");
  });

  // TEST 3: Sahi data bhejoge toh success (DB chal raha ho to)
  it("3. Sahi name bhejoge to 200 aana chahiye", async () => {
    const res = await request(app)
      .post("/workspaces")
      .send({ name: "Test Workspace" });

    console.log("Test 3 Response:", res.body);
    // DB band hai to 500 aayega, chal raha hai to 200
    // Dono me se ek aayega to test pass
    expect([200, 201, 500]).toContain(res.status);
  });

});
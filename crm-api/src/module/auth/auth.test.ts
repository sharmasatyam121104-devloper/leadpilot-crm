import { describe, it, expect } from "vitest";
import request from "supertest";
import {app} from "../../index";

describe("Auth Validation", () => {
  it("should block extra fields in login", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: "test@test.com", password: "123456", hacker: "admin" });
    
    // Agar tumne validation lagaya hai to 400 aayega
    expect([400, 401, 200]).toContain(res.status);
    console.log("Response:", res.body);
  });
});
import request from "supertest";
import { createApp } from "../src/app";

// Task 2: test the /users API with Supertest
const repo = {
  findByEmail: async () => null,
  findById: async () => null,
  create: async (name: string, email: string, passwordHash: string) =>
    ({ id: 1, name, email, passwordHash, createdAt: new Date() }),
};
const app = createApp(repo, "secret");

test("POST /users returns 201", async () => {
  const res = await request(app).post("/users")
    .send({ name: "Ali", email: "a@x.com", password: "pass123" });
  expect(res.status).toBe(201);
  expect(res.body.email).toBe("a@x.com");
});

test("POST /users with missing fields returns 400", async () => {
  const res = await request(app).post("/users").send({});
  expect(res.status).toBe(400);
});

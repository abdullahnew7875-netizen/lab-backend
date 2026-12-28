import { UserService } from "../src/application/UserService";

// Task 1: unit test for UserService
test("register returns the user without the password hash", async () => {
  const repo = {
    findByEmail: async () => null,
    findById: async () => null,
    create: async (name: string, email: string, passwordHash: string) =>
      ({ id: 1, name, email, passwordHash, createdAt: new Date() }),
  };
  const user = await new UserService(repo, "secret").register("Ali", "a@x.com", "pass123");
  expect(user).toMatchObject({ id: 1, name: "Ali" });
  expect(user).not.toHaveProperty("passwordHash");
});

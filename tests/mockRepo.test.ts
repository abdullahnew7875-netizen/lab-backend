import { UserService } from "../src/application/UserService";

// Task 3: mock the DB repository
test("register rejects a duplicate email", async () => {
  const repo = {
    findByEmail: jest.fn().mockResolvedValue({ id: 1, email: "a@x.com" }),
    findById: jest.fn(),
    create: jest.fn(),
  };
  const service = new UserService(repo, "secret");
  await expect(service.register("Ali", "a@x.com", "pass123"))
    .rejects.toThrow("Email already registered");
  expect(repo.findByEmail).toHaveBeenCalledWith("a@x.com");
  expect(repo.create).not.toHaveBeenCalled();
});

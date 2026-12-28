import { Router } from "express";
import { UserService } from "../application/UserService";
import { requireAuth } from "./auth";

export function userRoutes(service: UserService, secret: string): Router {
  const router = Router();

  router.post("/users", async (req, res) => {
    const { name, email, password } = req.body ?? {};
    res.status(201).json(await service.register(name, email, password));
  });

  router.post("/login", async (req, res) => {
    const { email, password } = req.body ?? {};
    res.json(await service.login(email, password));
  });

  router.get("/profile", requireAuth(secret), async (_req, res) => {
    res.json(await service.profile(res.locals.userId));
  });

  return router;
}

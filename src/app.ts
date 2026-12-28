import express, { ErrorRequestHandler } from "express";
import { AppError, UserService } from "./application/UserService";
import { UserRepository } from "./domain/User";
import { shopRoutes } from "./routes/shopRoutes";
import { shopRoutes } from "./routes/shopRoutes";
import { userRoutes } from "./routes/userRoutes";

export function createApp(users: UserRepository, secret: string) {
  const app = express();
  app.use(express.json());
  app.use(userRoutes(new UserService(users, secret), secret));

  app.use(shopRoutes(secret));

  app.use(shopRoutes(secret));

  const onError: ErrorRequestHandler = (err, _req, res, _next) => {
    const status = err instanceof AppError ? err.status : (err.status ?? 500);
    if (status === 500) console.error(err);
    res.status(status).json({ error: status === 500 ? "Server error" : err.message });
  };
  app.use(onError);
  return app;
}



import "reflect-metadata";
import { createApp } from "../src/app";
import { AppDataSource } from "../src/infra/dataSource";
import { TypeOrmUserRepository } from "../src/infra/TypeOrmUserRepository";

let ready: Promise<unknown> | undefined;
let app: ReturnType<typeof createApp> | undefined;

export default async function handler(req: any, res: any) {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    res.statusCode = 500;
    return res.end("JWT_SECRET is not set");
  }
  ready ??= AppDataSource.initialize();
  await ready;
  app ??= createApp(new TypeOrmUserRepository(), secret);
  app(req, res);
}
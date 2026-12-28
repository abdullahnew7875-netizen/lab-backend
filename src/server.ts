import { createApp } from "./app";
import { AppDataSource } from "./infra/dataSource";
import { TypeOrmUserRepository } from "./infra/TypeOrmUserRepository";

async function main() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("Set JWT_SECRET first");
  await AppDataSource.initialize();
   const port = Number(process.env.PORT) || 3000;
  createApp(new TypeOrmUserRepository(), secret).listen(port, () =>
    console.log(`API running on port ${port}`),
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});

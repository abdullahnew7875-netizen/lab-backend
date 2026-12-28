import { AppDataSource } from "./infra/dataSource";

async function main() {
  await AppDataSource.initialize();
  const done = await AppDataSource.runMigrations();
  console.log(`Migrations run: ${done.length}`);
  await AppDataSource.destroy();
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});

import "reflect-metadata";
import { DataSource } from "typeorm";
import { UserEntity } from "./UserEntity";
import { CategoryEntity, ProductEntity, CartItemEntity } from "./ShopEntities";
import { CreateUsers1700000000000 } from "./migrations/1700000000000-CreateUsers";
import { AddPassword1700000000001 } from "./migrations/1700000000001-AddPassword";
import { CreateShop1700000000002 } from "./migrations/1700000000002-CreateShop";

// Render provides DATABASE_URL; on your PC the local settings are used
const connection = process.env.DATABASE_URL
  ? { url: process.env.DATABASE_URL }
  : {
      host: "localhost",
      port: 5432,
      username: "postgres",
      password: process.env.DB_PASSWORD,
      database: "labdb",
    };

export const AppDataSource = new DataSource({
  type: "postgres",
  ...connection,
  entities: [UserEntity, CategoryEntity, ProductEntity, CartItemEntity],
  migrations: [CreateUsers1700000000000, AddPassword1700000000001, CreateShop1700000000002],
});
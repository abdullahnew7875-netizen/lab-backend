import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateShop1700000000002 implements MigrationInterface {
  async up(q: QueryRunner): Promise<void> {
    await q.query(`CREATE TABLE "categories" ("id" SERIAL PRIMARY KEY, "name" varchar NOT NULL UNIQUE)`);
    await q.query(`CREATE TABLE "products" ("id" SERIAL PRIMARY KEY, "name" varchar NOT NULL,
      "price" int NOT NULL, "categoryId" int NOT NULL REFERENCES "categories"("id"))`);
    await q.query(`CREATE TABLE "cart_items" ("id" SERIAL PRIMARY KEY,
      "userId" int NOT NULL REFERENCES "users"("id"),
      "productId" int NOT NULL REFERENCES "products"("id"),
      "quantity" int NOT NULL, UNIQUE ("userId", "productId"))`);
    await q.query(`INSERT INTO "categories" ("name") VALUES ('tech'), ('home')`);
    await q.query(`INSERT INTO "products" ("name", "price", "categoryId") VALUES
      ('Laptop', 900, 1), ('Mouse', 20, 1), ('Desk', 150, 2), ('Lamp', 35, 2)`);
  }

  async down(q: QueryRunner): Promise<void> {
    await q.query(`DROP TABLE "cart_items", "products", "categories"`);
  }
}

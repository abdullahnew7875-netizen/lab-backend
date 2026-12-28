import { Router } from "express";
import { ILike } from "typeorm";
import { AppError } from "../application/UserService";
import { AppDataSource } from "../infra/dataSource";
import { CartItemEntity, ProductEntity } from "../infra/ShopEntities";
import { requireAuth } from "./auth";

const positive = (value: unknown) => {
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1) throw new AppError(400, "Positive whole number required");
  return n;
};

export function shopRoutes(secret: string): Router {
  const router = Router();

  router.get("/products", async (req, res) => {
    const { search, category } = req.query;
    res.json(await AppDataSource.getRepository(ProductEntity).find({
      where: {
        ...(search ? { name: ILike(`%${search}%`) } : {}),
        ...(category ? { category: { name: String(category) } } : {}),
      },
      relations: { category: true },
      order: { id: "ASC" },
    }));
  });

  const cartOf = (userId: number) => AppDataSource.getRepository(CartItemEntity)
    .find({ where: { userId }, relations: { product: true } });

  router.get("/cart", requireAuth(secret), async (_req, res) => {
    res.json(await cartOf(res.locals.userId));
  });

  router.post("/cart", requireAuth(secret), async (req, res) => {
    const productId = positive(req.body?.productId);
    const quantity = positive(req.body?.quantity ?? 1);
    const userId = res.locals.userId;
    if (!(await AppDataSource.getRepository(ProductEntity).findOneBy({ id: productId })))
      throw new AppError(404, "Product not found");
    const cart = AppDataSource.getRepository(CartItemEntity);
    const item = (await cart.findOneBy({ userId, productId })) ??
      cart.create({ userId, productId, quantity: 0 });
    item.quantity += quantity;
    await cart.save(item);
    res.status(201).json(await cartOf(userId));
  });

  router.delete("/cart/:productId", requireAuth(secret), async (req, res) => {
    const userId = res.locals.userId;
    await AppDataSource.getRepository(CartItemEntity)
      .delete({ userId, productId: positive(req.params.productId) });
    res.json(await cartOf(userId));
  });

  return router;
}

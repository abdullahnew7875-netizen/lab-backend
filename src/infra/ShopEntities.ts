import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity("categories")
export class CategoryEntity {
  @PrimaryGeneratedColumn() id: number;
  @Column({ type: "varchar", unique: true }) name: string;
  @OneToMany(() => ProductEntity, (p) => p.category) products: any;
}

@Entity("products")
export class ProductEntity {
  @PrimaryGeneratedColumn() id: number;
  @Column({ type: "varchar" }) name: string;
  @Column({ type: "int" }) price: number;
  @ManyToOne(() => CategoryEntity, (c) => c.products) @JoinColumn({ name: "categoryId" }) category: any;
}

@Entity("cart_items")
export class CartItemEntity {
  @PrimaryGeneratedColumn() id: number;
  @Column({ type: "int" }) userId: number;
  @Column({ type: "int" }) productId: number;
  @Column({ type: "int" }) quantity: number;
  @ManyToOne(() => ProductEntity) @JoinColumn({ name: "productId" }) product: any;
}

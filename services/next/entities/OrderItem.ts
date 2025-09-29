import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import type Order from "./Order.ts";
import type Product from "./Product";

@Entity("order_item")
export default class OrderItem {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne("Order", (order: Order) => order.items, { onDelete: "CASCADE" })
  @JoinColumn({ name: "order_id" })
  order: Order;

  @ManyToOne("Product", (product: Product) => product, { eager: true })
  @JoinColumn({ name: "product_id" })
  product: Product;

  @Column("decimal", { precision: 10, scale: 2 })
  price: number;

  @Column({ default: 1 })
  quantity: number;
}

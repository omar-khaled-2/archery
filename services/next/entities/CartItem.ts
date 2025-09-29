import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToOne,
  JoinColumn,
  ManyToOne,
  ManyToMany,
} from "typeorm";
import type User from "./User";
import type Product from "./Product";

@Entity("cart_item")
export default class CartItem {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne("User", (user: User) => user.cart, { cascade: true })
  @JoinColumn({ name: "user_id" })
  user: User;

  @ManyToOne("Product", (product: Product) => product, {
    eager: true,
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "product_id" })
  product: Product;

  @Column({ default: 1 })
  quantity: number;

  @CreateDateColumn()
  createdAt: Date;
}

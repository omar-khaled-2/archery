import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from "typeorm";
import type User from "./User";
import type OrderItem from "./OrderItem";
import type Address from "./Address";

@Entity("orders")
export default class Order {
  @PrimaryGeneratedColumn("uuid")
  id: string ;

  @ManyToOne("User", (user: User) => user.orders, { onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user: User;

  @ManyToOne("Address", { eager: true })
  @JoinColumn({ name: "shipping_address_id" })
  shippingAddress: Address;

  @OneToMany("OrderItem", (item: OrderItem) => item.order, {
    cascade: true,
    eager: true,
  })
  items: OrderItem[];

  @Column("decimal", { precision: 10, scale: 2, default: 0 })
  total: number;

  @Column({
    type: "enum",
    enum: ["pending", "paid", "shipped", "completed", "cancelled"],
    default: "pending",
  })
  status: "pending" | "paid" | "shipped" | "completed" | "cancelled";

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

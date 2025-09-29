import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Admin,
  OneToMany,
  ManyToMany,
  JoinTable,
} from "typeorm";
import type Address from "./Address";
import type Product from "./Product";
import type CartItem from "./CartItem";
import Order from "./Order";

@Entity()
export default class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false })
  firstName: string;

  @Column({ nullable: false })
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column({ default: false })
  isEmailVerified: boolean;

  @CreateDateColumn()
  created_at: Date;

  @Column({ default: false })
  isAdmin: boolean;

  @OneToMany("Address", (address: Address) => address.user)
  addresses: Promise<Address[]>;

  @ManyToMany("Product", (product: Product) => product.wishers)
  @JoinTable({
    name: "user_wishlist",
    joinColumn: {
      name: "user_id",
      referencedColumnName: "id",
    },
    inverseJoinColumn: {
      name: "product_id",
      referencedColumnName: "id",
    },
  })
  wishlist: Promise<Product[]>;

  @OneToMany("CartItem", (cartItem: CartItem) => cartItem.user)
  cart: Promise<CartItem[]>;

  @OneToMany("Order", (order: Order) => order.user)
  orders: Promise<Order[]>;
}

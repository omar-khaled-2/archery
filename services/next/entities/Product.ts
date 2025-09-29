import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  ManyToMany,
  OneToOne,
  OneToMany,
} from "typeorm";
import type Brand from "./Brand";
import type Category from "./Category";
import type User from "./User";
import type Inventory from "./Inventory";
import type CartItem from "./CartItem";

@Entity()
export default class Product {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  name: string;

  @Column()
  price: number;

  @ManyToOne("Brand", (brand: Brand) => brand.products, { eager: true })
  brand: Brand;

  @ManyToOne("Category", (category: Category) => category.products, {
    eager: true,
  })
  category: Category;

  @Column()
  imageKey: string;

  @ManyToMany("User", (user: User) => user.wishlist, { onDelete: "CASCADE" })
  wishers: Promise<User[]>;

  @OneToOne("Inventory", (inventory: Inventory) => inventory.product, {
    onDelete: "CASCADE",
    eager: true,
  })
  inventory: Inventory;

  @OneToMany("CartItem", (cartItem: CartItem) => cartItem.product)
  cartItem: CartItem[];
}

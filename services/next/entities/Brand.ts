import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import type Product from "./Product";

@Entity()
export default class Brand {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToMany("Product", (product: Product) => product.brand)
  products: Product[];
}

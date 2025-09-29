import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
} from "typeorm";
import Product from "./Product";

@Entity()
class Inventory {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  quantity: number;

  @Column({ name: "minimum_quantity" })
  minimumQuantity: number;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToOne("Product", (product: Product) => product.inventory)
  @JoinColumn({ name: "product_id" })
  product: Product;
}

export default Inventory;

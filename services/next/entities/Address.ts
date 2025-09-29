import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import type User from "./User";

@Entity()
export default class Address {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({
    type: "enum",
    enum: ["home", "work", "other"],
    default: "home",
  })
  type: "home" | "work" | "other";

  @Column()
  name: string; // e.g. "My Apartment", "Office"

  @Column()
  street: string; // street name + number if available

  @Column()
  district: string; // neighborhood / area, e.g. "Nasr City"

  @Column()
  city: string; // e.g. "Cairo", "Alexandria"

  @Column()
  governorate: string; // e.g. "Cairo Governorate"

  @Column({ nullable: true })
  buildingNumber?: string;

  @Column({ nullable: true })
  floor?: string;

  @Column({ nullable: true })
  apartment?: string;

  @Column({ nullable: true })
  postalCode?: string;

  @Column()
  phoneNumber: string; // Egyptian mobile or landline

  @ManyToOne("User", (user: User) => user.addresses, { onDelete: "CASCADE" })
  user: User;
}

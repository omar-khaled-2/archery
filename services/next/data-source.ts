import { DataSource } from "typeorm";
import User from "./entities/User";
import Otp from "./entities/Otp";
import Address from "./entities/Address";
import Category from "./entities/Category";
import Brand from "./entities/Brand";
import Product from "./entities/Product";
import CartItem from "./entities/CartItem";
import Inventory from "./entities/Inventory";
import Order from "./entities/Order";
import OrderItem from "./entities/OrderItem";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "sphinx",
  password: "archery",
  database: "archery_db",
  synchronize: true,
  logging: true,
  entities: [User, Otp, Address, Category, Brand, Product, CartItem, Inventory,Order,OrderItem],
  subscribers: [],
  migrations: [],
});

export async function getDataSource() {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
  return AppDataSource;
}

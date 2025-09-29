import { BrandDto } from "./brand";
import { CategoryDto } from "./category";
import { InventoryDto } from "./Inventory";

export type DashboardProductDto = {
  id: string;
  name: string;
  price: number;
  imageKey: string;
  imageUrl: string;
  brand: BrandDto;
  category: CategoryDto;
  inventory: InventoryDto;
};

export type ProductCardDto = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  isFav: boolean;
  isInCart: boolean;
};

export type ProductWishlistCardDto = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
};

export type CartItemDto = {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
  category: CategoryDto;
  brand: BrandDto;
  stock: number;
};


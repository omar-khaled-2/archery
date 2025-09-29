"use server";
import { getDataSource } from "@/data-source";
import Brand from "@/entities/Brand";
import Category from "@/entities/Category";
import Product from "@/entities/Product";
import User from "@/entities/User";
import { PaginationState } from "@tanstack/react-table";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  PutObjectCommand,
  PutObjectCommandInput,
  DeleteObjectCommandInput,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import path from "path";

import s3Client from "@/lib/s3-client";
import Inventory from "@/entities/Inventory";
interface GetUserProps {
  pagination: PaginationState;
}
export const getUsers = async ({
  pagination: { pageIndex, pageSize },
}: GetUserProps) => {
  const datasource = await getDataSource();
  const userRepositry = datasource.getRepository(User);

  const result = await userRepositry.findAndCount({
    skip: pageIndex * pageSize,
    take: pageSize,
  });

  return result;
};

interface CreateUserProps {
  firstName: string;
  lastName: string;
  email: string;
  isAdmin: boolean;
}
export const createUser = async (props: CreateUserProps) => {
  const datasource = await getDataSource();
  const userRepositry = datasource.getRepository(User);
  const user = userRepositry.create(props);
  await userRepositry.save(user);
};

export const getUserById = async (id: number) => {
  const datasource = await getDataSource();
  const userRepositry = datasource.getRepository(User);
  const user = await userRepositry.findOneBy({ id });
  return user;
};

export const updateUser = async (id: number, props: CreateUserProps) => {
  const datasource = await getDataSource();
  const userRepositry = datasource.getRepository(User);
  const user = await userRepositry.findOneBy({ id });
  if (!user) return null;
  Object.assign(user, props);
  await userRepositry.save(user);
};

export const deleteUser = async (id: number) => {
  const datasource = await getDataSource();
  const userRepositry = datasource.getRepository(User);
  await userRepositry.delete({ id });
};

export const createCategory = async (formData: FormData) => {
  const name = formData.get("name") as string;
  const datasource = await getDataSource();
  const categoryRepositry = datasource.getRepository(Category);
  const category = categoryRepositry.create({ name, products: [] });
  await categoryRepositry.save(category);
  revalidatePath("/dashboard/categories");
};

export const deleteCategory = async (id: number) => {
  const datasource = await getDataSource();
  const categoryRepositry = datasource.getRepository(Category);
  await categoryRepositry.delete({ id });
  revalidatePath("/dashboard/categories");
};

export const createBrand = async (formData: FormData) => {
  const name = formData.get("name") as string;
  const datasource = await getDataSource();
  const brandRepositry = datasource.getRepository(Brand);
  const brand = brandRepositry.create({ name, products: [] });
  await brandRepositry.save(brand);
  revalidatePath("/dashboard/brands");
  redirect("/dashboard/brands");
};

export const deleteBrand = async (id: number) => {
  const datasource = await getDataSource();
  const brandRepositry = datasource.getRepository(Brand);
  await brandRepositry.delete({ id });
  revalidatePath("/dashboard/brands");
};

export const createProduct = async (formData: FormData) => {
  const name = formData.get("name") as string;
  const image = formData.get("image") as File;
  const arrayBuffer = await image.arrayBuffer();
  const key = `${Date.now()}${path.extname(image.name)}`;
  const putObjectCommandInput: PutObjectCommandInput = {
    Bucket: "product-images",
    Key: key,

    Body: Buffer.from(arrayBuffer),
    ContentType: image.type,
  };

  await s3Client.send(new PutObjectCommand(putObjectCommandInput));
  const price = Number(formData.get("price"));
  const categoryId = Number(formData.get("category"));
  const brandId = Number(formData.get("brand"));
  const quantity = Number(formData.get("quantity"));
  const minimumQuantity = Number(formData.get("minimum-quantity"));
  const datasource = await getDataSource();
  const productRepositry = datasource.getRepository(Product);
  const inventoryRepositry = datasource.getRepository(Inventory);
  const categoryRepositry = datasource.getRepository(Category);
  const brandRepositry = datasource.getRepository(Brand);
  const category = await categoryRepositry.findOneBy({ id: categoryId });
  const brand = await brandRepositry.findOneBy({ id: brandId });

  const product = productRepositry.create({
    name,
    price,
    category,
    brand,
    imageKey: key,
  });
  await productRepositry.save(product);

  const inventory = new Inventory();
  inventory.quantity = quantity;
  inventory.minimumQuantity = minimumQuantity;
  inventory.product = product;
  await inventoryRepositry.save(inventory);

  revalidatePath("/dashboard/products");
  redirect("/dashboard/products");
};

export const deleteProduct = async (id: string) => {
  const datasource = await getDataSource();
  const productRepositry = datasource.getRepository(Product);
  await productRepositry.delete({ id });
  revalidatePath("/dashboard/products");
  redirect("/dashboard/products");
};

export const getProductById = async (id: string) => {
  const datasource = await getDataSource();
  const productRepositry = datasource.getRepository(Product);
  const product = await productRepositry.findOne({
    where: { id },
    relations: ["brand", "category"],
  });
  return product;
};

export const EditProduct = async (formData: FormData) => {
  const id = formData.get("id") as string;
  const product = await getProductById(id);

  const name = formData.get("name") as string;
  const image = formData.get("image") as File;
  const price = Number(formData.get("price"));

  if (image && image.size > 0) {
    const arrayBuffer = await image.arrayBuffer();
    const imageKey = `${Date.now()}${path.extname(image.name)}`;
    const putObjectCommandInput: PutObjectCommandInput = {
      Bucket: "product-images",
      Key: imageKey,
      Body: Buffer.from(arrayBuffer),
      ContentType: image.type,
    };
    const deleteObjectCommandInput: DeleteObjectCommandInput = {
      Bucket: "product-images",
      Key: product.imageKey,
    };

    await Promise.all([
      s3Client.send(new PutObjectCommand(putObjectCommandInput)),
      s3Client.send(new DeleteObjectCommand(deleteObjectCommandInput)),
    ]);
    product.imageKey = imageKey;
  }
  const categoryId = Number(formData.get("category"));
  const brandId = Number(formData.get("brand"));
  const datasource = await getDataSource();
  const productRepositry = datasource.getRepository(Product);
  const categoryRepositry = datasource.getRepository(Category);
  const brandRepositry = datasource.getRepository(Brand);
  const category = await categoryRepositry.findOneBy({ id: categoryId });
  const brand = await brandRepositry.findOneBy({ id: brandId });
  Object.assign(product, { name, price, category, brand });
  await productRepositry.save(product);
  revalidatePath("/dashboard/products");
  redirect("/dashboard/products");
};

export const editCategory = async (id: number, name: string) => {
  const datasource = await getDataSource();
  const categoryRepositry = datasource.getRepository(Category);
  await categoryRepositry.update({ id }, { name });
};

import React from "react";
import { DataTable } from "@/components/ui/data-table";
import { columns } from "./columns";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getDataSource } from "@/data-source";
import Product from "@/entities/Product";
import { DashboardProductDto } from "@/dto/product";
import { getSigned } from "@/lib/get-signed-url";

const PAGE_SIZE = 10;

export default async function ProductsPage(props: PageProps<never>) {
  const searchParams = await props.searchParams;

  const pageIndex = Number(searchParams["page"] as string) - 1 || 0;

  const dataSource = await getDataSource();
  const productRepository = dataSource.getRepository(Product);

  const [result, count] = await productRepository.findAndCount({
    skip: pageIndex * PAGE_SIZE,
    take: PAGE_SIZE,
    relations: ["category", "brand"],
  });

  const products: DashboardProductDto[] = await Promise.all(
    result.map(async (product) => ({
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: await getSigned(product.imageKey),
      imageKey: product.imageKey,

      category: {
        id: product.category.id,
        name: product.category.name,
      },
      brand: {
        id: product.brand.id,
        name: product.brand.name,
      },
      inventory: {
        quantity: product.inventory.quantity,
        minimumQuantity: product.inventory.minimumQuantity,
      },
    })),
  );

  return (
    <div className="container mx-auto py-10">
      <div className="flex flex-row items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Products</h1>
        <Button asChild variant="outline">
          <Link href="/dashboard/products/add">Create new</Link>
        </Button>
      </div>

      <DataTable
        data={products}
        count={count}
        pageSize={PAGE_SIZE}
        columns={columns}
      />
    </div>
  );
}

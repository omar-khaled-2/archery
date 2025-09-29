import { Separator } from "@/components/ui/separator";
import { DataTable } from "@/components/ui/data-table";
import { columns } from "./columns";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getDataSource } from "@/data-source";
import { BrandDto } from "@/dto/brand";

export const metadata = {
  title: "Brands",
};

export const dynamic = "force-dynamic";

export default async function BrandsPage() {
  const dataSource = await getDataSource();
  const result = await dataSource.getRepository("Brand").find();

  const brands: BrandDto[] = result.map((brand) => ({
    id: brand.id,
    name: brand.name,
  }));

  return (
    <div className="flex-col">
      <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex flex-row items-center justify-between">
          <h1 className="text-2xl font-bold">Brands</h1>
          <Button asChild variant="outline">
            <Link href="/dashboard/brands/add">Create new</Link>
          </Button>
        </div>
        <Separator />
        <DataTable columns={columns} data={brands} />
      </div>
    </div>
  );
}

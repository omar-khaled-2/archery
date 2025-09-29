import { DataTable } from "@/components/ui/data-table";
import { columns } from "./columns";

import CreateCategoryDialog from "@/components/create-category-dialog";
import { getDataSource } from "@/data-source";
import { CategoryDto } from "@/dto/category";

export const metadata = {
  title: "Categories",
};
export const dynamic = "force-dynamic";
export default async function CategoriesPage() {
  const dataSource = await getDataSource();
  const result = await dataSource.getRepository("Category").find();
  const categories: CategoryDto[] = result.map((category) => ({
    id: category.id,
    name: category.name,
  }));

  return (
    <div className="flex flex-col">
      <div className="flex-1 space-y-6 p-8">
        {/* Header */}
        <div className="flex flex-row items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Categories</h1>
            <p className="text-sm text-muted-foreground">
              Manage and organize your product categories
            </p>
          </div>
          <CreateCategoryDialog />
        </div>

        {/* Data Table */}
        <DataTable columns={columns} data={categories} />
      </div>
    </div>
  );
}

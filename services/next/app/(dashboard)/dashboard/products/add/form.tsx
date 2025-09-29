import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createProduct } from "../../actions";
import { getDataSource } from "@/data-source";
import Brand from "@/entities/Brand";
import Category from "@/entities/Category";

export const dynamic = "force-dynamic";

export default async function ProductForm() {
  const dataSource = await getDataSource();
  const brandRepository = dataSource.getRepository(Brand);
  const categoryRepository = dataSource.getRepository(Category);
  const categories = await categoryRepository.find();
  const brands = await brandRepository.find();

  return (
    <div className="max-w-3xl">
      <Card className="rounded-2xl bg-transparent shadow-none border-none">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">
            Create New Product
          </CardTitle>
          <CardDescription>
            Fill in the details below to add a new product to your inventory.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form
            action={createProduct}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* Product Name */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="name">Product Name</Label>
              <Input
                id="name"
                name="name"
                placeholder="Enter product name"
                required
              />
            </div>

            {/* Price */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="price">Price</Label>
              <Input
                id="price"
                name="price"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                required
              />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                name="description"
                placeholder="Short description..."
                required
              />
            </div>

            {/* Quantity */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                name="quantity"
                type="number"
                min="0"
                required
              />
            </div>

            {/* Minimum Quantity */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="minimum-quantity">Minimum Quantity</Label>
              <Input
                id="minimum-quantity"
                name="minimum-quantity"
                type="number"
                min="0"
                required
              />
            </div>

            {/* Category */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="category">Category</Label>
              <Select name="category" required>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Available Categories</SelectLabel>
                    {categories.map((category) => (
                      <SelectItem
                        key={category.id}
                        value={category.id.toString()}
                      >
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Brand */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="brand">Brand</Label>
              <Select name="brand" required>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a brand" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Available Brands</SelectLabel>
                    {brands.map((brand) => (
                      <SelectItem key={brand.id} value={brand.id.toString()}>
                        {brand.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Image Upload */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <Label htmlFor="image">Product Image</Label>
              <Input id="image" type="file" name="image" required />
              <p className="text-xs text-muted-foreground">
                Upload a high-quality product image.
              </p>
            </div>

            {/* Submit */}
            <div className="md:col-span-2 flex justify-end">
              <Button type="submit" className="px-8">
                Save Product
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

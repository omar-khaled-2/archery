import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createProduct, EditProduct, getProductById } from "../../actions";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DeleteProductButton from "../components/delete-product-button";
import Link from "next/link";
import { getSigned } from "@/lib/get-signed-url";
import { getDataSource } from "@/data-source";
import Category from "@/entities/Category";
import Brand from "@/entities/Brand";

const EditProductPage = async (
  props: PageProps<"/dashboard/products/[id]">,
) => {
  const params = await props.params;
  const id = params.id;

  const product = await getProductById(id);

  const dataSource = await getDataSource();
  const categoryRepositry = dataSource.getRepository(Category);
  const brandRepository = dataSource.getRepository(Brand);

  const categories = await categoryRepositry.find();
  const brands = await brandRepository.find();
  const productImageUrl = await getSigned(product.imageKey);

  return (
    <div className="max-w-3xl px-10 py-10">
      <form action={EditProduct} className="flex flex-col gap-8">
        <input type="hidden" name="id" value={id} />
        <div className="flex flex-col gap-4">
          <Label>Name</Label>
          <Input name="name" required defaultValue={product.name} />
        </div>

        <div className="flex flex-col gap-4">
          <Label>Description</Label>
          <Input name="description" required defaultValue={product.name} />
        </div>

        <div className="flex flex-col gap-4">
          <Label>Image</Label>
          <Link href={productImageUrl}>{product.imageKey}</Link>
          <Input type="file" name="image" />
        </div>
        <div className="flex flex-col gap-4">
          <Label>Price</Label>
          <Input
            name="price"
            type="number"
            required
            defaultValue={product.price}
          />
        </div>
        <div className="flex flex-col gap-4">
          <Label>Category</Label>
          <Select
            name="category"
            required
            defaultValue={product.category.id.toString()}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id.toString()}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-4">
          <Label>Brand</Label>
          <Select
            name="brand"
            required
            defaultValue={product.brand.id.toString()}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a Brand" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {brands.map((brand) => (
                  <SelectItem key={brand.id} value={brand.id.toString()}>
                    {brand.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-row justify-between">
          <Button type="submit">Submit</Button>

          <DeleteProductButton id={id} />
        </div>
      </form>
    </div>
  );
};

export default EditProductPage;

import { getDataSource } from "@/data-source";
import { ProductCardDto } from "@/dto/product";
import Product from "@/entities/Product";
import { getSigned } from "@/lib/get-signed-url";
import { getUserIdFromCookies } from "../action";
import ProductCard from "@/components/product-card";
export const dynamic = "force-dynamic";
export default async function ProductsPage(props: PageProps<never>) {
  const dataSource = await getDataSource();
  const productRepository = await dataSource.getRepository(Product);
  const userId = await getUserIdFromCookies();
  const searchParams = await props.searchParams;

  const selectedCategories =
    searchParams["categories"] && searchParams["categories"] != ""
      ? (searchParams["categories"] as string).split(",")
      : [];
  const selectedBrands =
    searchParams["brands"] && searchParams["brands"] != ""
      ? (searchParams["brands"] as string).split(",")
      : [];
  const searchTerm = searchParams["searchTerm"] || "";

  const result = await productRepository
    .createQueryBuilder("product")
    .orderBy("RANDOM()")
    .innerJoin("product.category", "category")
    .addSelect("category.name")
    .innerJoin("product.brand", "brand")
    .addSelect("brand.name")
    .where("product.name ILIKE :searchTerm", { searchTerm: `%${searchTerm}%` })
    .where(
      selectedCategories.length > 0
        ? "category.name IN (:...categories)"
        : "1=1",
      { categories: selectedCategories },
    )
    .andWhere(
      selectedBrands.length > 0 ? "brand.name IN (:...brands)" : "1=1",
      { brands: selectedBrands },
    )
    .addSelect(
      (qb) =>
        qb
          .subQuery()
          .select("1")
          .from("user_wishlist", "wishlist")
          .where("wishlist.product_id = product.id")
          .andWhere("wishlist.user_id = :userId"),
      "isFav",
    )
    .addSelect(
      (qb) =>
        qb
          .subQuery()
          .select("1")
          .from("cart_item", "item")
          .where("item.product_id = product.id")
          .andWhere("item.user_id = :userId"),
      "isInCart",
    )
    .setParameter("userId", userId)
    .getRawMany();

  const products: ProductCardDto[] = await Promise.all(
    result.map(async (product) => ({
      id: product.product_id,
      name: product.product_name,
      price: product.product_price,
      imageUrl: await getSigned(product.product_imageKey),
      isFav: product.isFav == 1,
      isInCart: product.isInCart == 1,
    })),
  );

  return (
    <div className="flex-1 grid grid-cols-4 auto-rows-min">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

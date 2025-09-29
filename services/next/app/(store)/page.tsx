import { Button } from "@/components/ui/button";
import { Target, Zap, Shield, Award } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import ProductCard from "@/components/product-card";
import { getDataSource } from "@/data-source";
import Product from "@/entities/Product";
import { ProductCardDto } from "@/dto/product";

import { getSigned } from "@/lib/get-signed-url";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const dataSource = await getDataSource();
  const productRepository = dataSource.getRepository(Product);

  const userId = 11;

  const result = await productRepository
    .createQueryBuilder("product")
    .orderBy("RANDOM()")
    .limit(4)
    .innerJoin("product.category", "category")
    .addSelect("category.name")
    .innerJoin("product.brand", "brand")
    .addSelect("brand.name")
    .addSelect(
      (qb) =>
        qb
          .subQuery()
          .select("1")
          .from("user_wishlist", "wishlist")
          .where("wishlist.product_id = product.id")
          .andWhere("wishlist.user_id = :userId", { userId }),
      "isFav",
    )
    .setParameter("userId", userId)
    .getRawMany();

  const products: ProductCardDto[] = await Promise.all(
    result.map(async (product) => ({
      id: product.product_id,
      name: product.product_name,
      price: product.product_price,
      imageUrl: await getSigned(product.product_imageKey),
      isFav: !!product.isFav,
      isInCart: false,
    })),
  );
  const features = [
    {
      icon: Target,
      title: "Precision Crafted",
      description: "Every product is selected for accuracy and performance",
    },
    {
      icon: Shield,
      title: "Quality Guaranteed",
      description: "30-day money-back guarantee on all purchases",
    },
    {
      icon: Zap,
      title: "Fast Shipping",
      description: "Free shipping on orders over $75",
    },
    {
      icon: Award,
      title: "Expert Support",
      description: "Get advice from certified archery professionals",
    },
  ];

  return (
    <div >
    

      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/archery-landscape-forest-target-practice-outdoor-s.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            Master Your Aim
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-balance opacity-90">
            Premium archery equipment for hunters, sport shooters, and
            enthusiasts
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-6">
              Shop Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 bg-black/30 border-white text-white hover:bg-black/40 hover:border-white"
            >
              View Catalog
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              Featured Products
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Discover our most popular archery equipment, trusted by
              professionals and enthusiasts alike
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" asChild>
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Ready to Improve Your Accuracy?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto text-balance">
            Join thousands of satisfied customers who trust us for their archery
            needs
          </p>
          <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
            Start Shopping
          </Button>
        </div>
      </section>

    </div>
  );
}

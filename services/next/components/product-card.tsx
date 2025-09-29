import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ActionCartButton } from "./action-cart-button";
import { ProductCardDto } from "@/dto/product";
import { AddToWishlistButton } from "./add-to-wishlist-button";
interface ProductCardProps {
  product: ProductCardDto;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card
      key={product.id}
      className="group hover:shadow-lg p-0 transition-shadow duration-300"
    >
      <CardHeader className="p-0">
        <div className="relative overflow-hidden rounded-t-lg">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {/* {product.badge && (
                      <Badge
                        className="absolute top-3 left-3"
                        variant={
                          product.badge === "Sale" ? "destructive" : product.badge === "New" ? "secondary" : "default"
                        }
                      >
                        {product.badge}
                      </Badge>
                    )} */}
        </div>
      </CardHeader>

      <CardContent className="p-4">
        <CardTitle className="text-lg mb-2 line-clamp-2">
          {product.name}
        </CardTitle>
        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center">
            {/* {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                          }`}
                        />
                      ))} */}
          </div>
          {/* <span className="text-sm text-muted-foreground">({product.reviews})</span> */}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-primary">
            ${product.price}
          </span>
        </div>
      </CardContent>

      <CardFooter className="p-4 flex flex-row gap-2">
        <ActionCartButton
          productId={product.id}
          action={product.isInCart ? "remove" : "add"}
          classname="flex-1"
        />
        <AddToWishlistButton productId={product.id} isFav={product.isFav} />
      </CardFooter>
    </Card>
  );
}

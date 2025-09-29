import { ActionCartButton } from "@/components/action-cart-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import WishlistProductCard from "@/components/wishlist-product-card";
import Image from "next/image";
import { getCurrentUser } from "../../action";
import { getSigned } from "@/lib/get-signed-url";
import { ProductWishlistCardDto } from "@/dto/product";
import Wishlist from "@/components/wishlist";


export const dynamic = "force-dynamic"

export default async function WishlistPage() {
  const user = await getCurrentUser()
  const wishlist = await user.wishlist

  const items:ProductWishlistCardDto[] = await Promise.all(wishlist.map(async (item) => {
    return {
      id: item.id,
      name: item.name,
      price: item.price,
      imageUrl: await getSigned(item.imageKey),
    }
  }))
  return (
    <Card>
      <CardHeader>
        <CardTitle>Wishlist</CardTitle>
      </CardHeader>
      <CardContent>
        <Wishlist items={items}/>
      </CardContent>
    </Card>
  );
}

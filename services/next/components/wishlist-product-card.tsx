import { ActionCartButton } from "@/components/action-cart-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProductWishlistCardDto } from "@/dto/product";
import Image from "next/image";
import React from "react";


interface WishlistProductCardProps {
    item: ProductWishlistCardDto;
    onRemove: () => void;
}

const WishlistProductCard:React.FC<WishlistProductCardProps> = ({item,onRemove}) => {
    return (
        <div className="border rounded-lg p-4">
              <div className="flex gap-4">
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-md"
                  width={100}
                  height={100}
                />
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">{item.name}</h4>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg font-bold text-primary">
                      ${item.price}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <ActionCartButton productId={item.id} action="add" />
                    <Button variant="outline" onClick={onRemove} size="sm">
                      Remove
                    </Button>
                  </div>
                </div>
              </div>
            </div>
    )
}


export default WishlistProductCard;
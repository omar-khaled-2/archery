"use client";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { CartItemDto } from "@/dto/product";
import Image from "next/image";

interface CartItemCardProps {
  item: CartItemDto;
  onRemove: () => void;
  onChangeQuantity: (quantity: number) => void;
}

const CartItemCard: React.FC<CartItemCardProps> = ({
  item,
  onChangeQuantity,
  onRemove,
}) => {
  return (
    <Card key={item.id}>
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full md:w-32 h-32 overflow-hidden rounded-md bg-card">
            <Image
              width={128}
              height={128}
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 space-y-2">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg">{item.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.brand.name}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={onRemove}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Quantity:</span>
                <div className="flex items-center border rounded-md">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onChangeQuantity(item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="px-3 py-1 min-w-[2.5rem] text-center">
                    {item.quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onChangeQuantity(item.quantity + 1)}
                    disabled={item.quantity >= item.stock}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="text-right">
                <div className="text-lg font-bold text-primary">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <div className="text-sm text-muted-foreground">
                  ${item.price.toFixed(2)} each
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CartItemCard;

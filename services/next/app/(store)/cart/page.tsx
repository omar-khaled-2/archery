"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { getCartItems, removeCartItem, updateCartItem } from "../action";
import CartItemCard from "@/components/cart-item-card";
import { CartItemDto } from "@/dto/product";
import { useEffect, useState } from "react";

export const dynamic = "force-dynamic";
export default function CartPage() {
  const [items, setItems] = useState<CartItemDto[]>([]);
  useEffect(() => {
    getCartItems().then(setItems);
  }, []);

  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  const handleRemoveItem = async (id: number) => {
    await removeCartItem(id);
    setItems(items.filter((item) => item.id !== id));
  };

  const handleChangeItemQuantity = async (id: number, quantity: number) => {
    await updateCartItem(id, quantity);
    setItems(
      items.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  };

  const shipping = total > 100 ? 0 : 9.99;
  const tax = total * 0.08;
  const finalTotal = total + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-md mx-auto">
          <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
          <p className="text-muted-foreground mb-8">
            Looks like you haven&apos;t added any items to your cart yet. Start
            shopping to fill it up!
          </p>
          <Link href="/products">
            <Button size="lg">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/products">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Continue Shopping
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">Shopping Cart</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <CartItemCard
              item={item}
              key={item.id}
              onRemove={() => handleRemoveItem(item.id)}
              onChangeQuantity={(quantity) =>
                handleChangeItemQuantity(item.id, quantity)
              }
            />
          ))}
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal ({0} items)</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>

              <Separator />

              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-primary">${finalTotal.toFixed(2)}</span>
              </div>

              <Button className="w-full" size="lg">
                <Link href="/checkout" className="w-full">
                  Proceed to Checkout
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Promo Code */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Promo Code</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input placeholder="Enter promo code" />
                <Button variant="outline">Apply</Button>
              </div>
              <div className="text-xs text-muted-foreground">
                Try: ARCHERY10 for 10% off or WELCOME5 for $5 off
              </div>
            </CardContent>
          </Card>

          {/* Free Shipping Notice */}
          {total < 100 && (
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-4">
                <p className="text-sm">
                  <span className="font-medium">Almost there!</span> Add $
                  {(100 - total).toFixed(2)} more to get free shipping.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

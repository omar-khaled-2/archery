import type React from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Shield } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { forbidden } from "next/navigation";
import { getCurrentUser } from "../action";
import CartItem from "@/entities/CartItem";
import { getSigned } from "@/lib/get-signed-url";
import { CartItemDto } from "@/dto/product";

export default async function CheckoutPage({ children }) {
  const user = await getCurrentUser();
  const cart = await user.cart;

  const items: CartItemDto[] = await Promise.all(
    cart.map(async (item: CartItem) => {
      return {
        id: item.id,
        name: item.product.name,
        brand: {
          id: item.product.brand.id,
          name: item.product.brand.name,
        },
        category: {
          id: item.product.category.id,
          name: item.product.category.name,
        },
        imageUrl: await getSigned(item.product.imageKey),
        price: item.product.price,
        quantity: item.quantity,
        stock: item.product.inventory.quantity,
      };
    }),
  );

  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  const shipping = total > 100 ? 0 : 9.99;
  const tax = total * 0.08;
  const finalTotal = total + shipping + tax;

  if (items.length === 0) throw forbidden();

  // <div className="container mx-auto px-4 py-16">
  //   <div className="text-center max-w-md mx-auto">
  //     <CheckCircle className="w-16 h-16 mx-auto text-green-600 mb-4" />
  //     <h1 className="text-2xl font-bold mb-4">Order Confirmed!</h1>
  //     <p className="text-muted-foreground mb-8">
  //       Thank you for your order. You'll receive a confirmation email shortly with tracking information.
  //     </p>
  //     <div className="space-y-4">
  //       <Button onClick={() => router.push("/account")} className="w-full">
  //         View Order Status
  //       </Button>
  //       <Button variant="outline" onClick={() => router.push("/products")} className="w-full">
  //         Continue Shopping
  //       </Button>
  //     </div>
  //   </div>
  // </div>

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/cart">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Cart
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">Checkout</h1>
      </div>

      <div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">{children}</div>

          <div className="space-y-6 col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map(async (item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-16 h-16 overflow-hidden rounded-md bg-card">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{item.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {item.brand.name}
                      </p>
                      <p className="text-xs">Qty: {item.quantity}</p>
                    </div>
                    <div className="text-sm font-medium">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Shipping</span>
                    <span>
                      {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold">
                    <span>Total</span>
                    <span className="text-primary">
                      ${finalTotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4 text-primary" />
                  <span className="font-medium text-sm">Secure Checkout</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Your payment information is encrypted and secure. We never
                  store your card details.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

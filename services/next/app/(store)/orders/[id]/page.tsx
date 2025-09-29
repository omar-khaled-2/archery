
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Package, MapPin, CreditCard } from "lucide-react";
import Link from "next/link";
import { getCurrentUser } from "../../action";
import { getDataSource } from "@/data-source";
import Order from "@/entities/Order";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function OrderDetailsPage(props:PageProps<"/orders/[id]">) {
    const {id:orderId} = await props.params

  const user = await getCurrentUser()
  if(!user) throw notFound()
  const dataSource = await getDataSource()
const orderRepository = dataSource.getRepository(Order)

  const order = await orderRepository.findOne({where:{user:{id:user.id},id:orderId},relations:{shippingAddress:true,items:{product:true}}})

  return (
    <div className="container mx-auto px-4 py-8">
   
      <div className="flex items-center gap-4 mb-8">
        <Link href="/account/orders">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Orders
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">Order Details</h1>
      </div>


      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Order #{order.id}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p>
            <span className="font-medium">Status:</span> {order.status}
          </p>
          <p>
            <span className="font-medium">Date:</span> {order.createdAt.toDateString()}
          </p>
          <p>
            <span className="font-medium">Total:</span> $
            {order.total}
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Items */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5" /> Items
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center border-b pb-2 last:border-b-0"
                >
                  <div>
                    <p className="font-medium">{item.product.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <span className="font-medium">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Shipping & Payment */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" /> Shipping Address
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              <p>{order.shippingAddress.name}</p>
              <p>{order.shippingAddress.apartment}</p>
              <p>{order.shippingAddress.phoneNumber}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" /> Payment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>{"Credit Card (Visa •••• 4242)"}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex justify-between text-lg font-bold">
                <span>Order Total</span>
                <span className="text-primary">${order.total}</span>
              </div>
              <Separator className="my-4" />
              <Button className="w-full">Track Order</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

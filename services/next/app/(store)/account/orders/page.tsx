import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OrderCardDto } from "@/dto/order";
import { getCurrentUser } from "../../action";
import { getDataSource } from "@/data-source";
import Order from "@/entities/Order";
import OrderItem from "@/entities/OrderItem";
import Link from "next/link";


export const dynamic = "force-dynamic";


export default async function Orders() {

  const user = await getCurrentUser()
  const dataSource = await getDataSource()
  const orderRepository = dataSource.getRepository(Order)

  const result = await orderRepository.find({where:{user:{id:user.id}},relations:{items:true}})



  const orders:OrderCardDto[] = result.map((order:Order) => {
    return {
      id: order.id,
      date: order.createdAt.toDateString(),
      status: order.status,
      total: order.total,
      items: order.items.map((item:OrderItem) => {
        return {
          name: item.product.name,
          quantity: item.quantity,
          price: item.product.price,
        }
      })
    }
  })
  return (
    <Card>
      <CardHeader>
        <CardTitle>Order History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="border rounded-lg p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-semibold">Order {order.id}</h4>
                  <p className="text-sm text-muted-foreground">
                    Placed on {order.date}
                  </p>
                </div>
                <div className="text-right">
                  <Badge
                    variant={
                      order.status === "Delivered" ? "default" : "secondary"
                    }
                  >
                    {order.status}
                  </Badge>
                  <p className="text-lg font-bold text-primary mt-1">
                    ${order.total}
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                {order.items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>${item.price}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" asChild size="sm">
                  <Link href={`/orders/${order.id}`}>
                  View Details

                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function InventoryForm() {
  return (
    <Card className="shadow-none border-none bg-transparent">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Manage Inventory</CardTitle>
        <CardDescription>
          Update stock levels and minimum quantity for your products.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Quantity */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="quantity">Current Quantity</Label>
            <Input
              id="quantity"
              name="quantity"
              type="number"
              min="0"
              placeholder="0"
              required
            />
          </div>

          {/* Minimum Quantity */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="minimumQuantity">Minimum Quantity</Label>
            <Input
              id="minimumQuantity"
              name="minimumQuantity"
              type="number"
              min="0"
              placeholder="0"
              required
            />
          </div>

          {/* Submit */}
          <div className="md:col-span-2 flex justify-end">
            <Button type="submit" className="px-8">
              Save Inventory
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { checkout } from "../../action";
export const dynamic = "force-dynamic";
const PaymentStep = () => {
  return (
    <form action={checkout}>
      <Card className="p-6 shadow-sm border rounded-2xl">
        <CardHeader className="space-y-1">
          <CardTitle className="text-lg font-semibold">
            Payment Details
          </CardTitle>
          <CardDescription>
            Enter your card information securely below
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="cardNumber">Card Number</Label>
            <Input
              id="cardNumber"
              name="cardNumber"
              type="text"
              placeholder="1234 5678 9012 3456"
              inputMode="numeric"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="expiryDate">Expiry Date</Label>
              <Input
                id="expiryDate"
                name="expiryDate"
                type="text"
                placeholder="MM/YY"
                inputMode="numeric"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cvv">CVV</Label>
              <Input
                id="cvv"
                name="cvv"
                type="password"
                placeholder="123"
                inputMode="numeric"
                maxLength={4}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="nameOnCard">Name on Card</Label>
            <Input
              id="nameOnCard"
              name="nameOnCard"
              type="text"
              placeholder="John Doe"
              required
            />
          </div>

          <div className="pt-4">
            <Button className="w-full">Pay Securely</Button>
          </div>
        </CardContent>
      </Card>
    </form>
  );
};

export default PaymentStep;

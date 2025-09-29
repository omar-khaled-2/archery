import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check, Truck } from "lucide-react";
import { getCurrentUser, selectCheckoutAddress } from "../../action";
import { AddressCard } from "@/components/address-card";

import Link from "next/link";
import {
  RadioGroup,
  RadioGroupIndicator,
  RadioGroupItem,
} from "@radix-ui/react-radio-group";
import { Separator } from "@/components/ui/separator";
import { AddressDto } from "@/dto/address";

export const dynamic = "force-dynamic";

const ShippingStep = async () => {
  const total = 1000;
  const user = await getCurrentUser();
  const addresses:AddressDto[] = (await user.addresses).map((address) => ({
    id:address.id,
    type:address.type,
    name:address.name,
    street:address.street,
    city:address.city,
    governorate:address.governorate,
    buildingNumber:address.buildingNumber,
    floor:address.floor,
    district:address.district,
    apartment:address.apartment,
    postalCode:address.postalCode,
    phoneNumber:address.phoneNumber
  }));



  return (
    <form className="space-y-6" action={selectCheckoutAddress}>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="w-5 h-5" />
            Contact & Shipping Information
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col">
          <RadioGroup name="address" required>
            {addresses.map((address, index) => (
              <div key={address.id}>
                <div className="flex flex-row">
                  <RadioGroupItem
                    value={address.id}
                    className="w-20 cursor-pointer flex justify-center items-center"
                  >
                    <RadioGroupIndicator
                      forceMount
                      asChild
                      className="data-[state=unchecked]:invisible"
                    >
                      <Check className="w-5 h-5" />
                    </RadioGroupIndicator>
                  </RadioGroupItem>
                  <AddressCard address={address} className="flex-1" />
                </div>

                {index < addresses.length - 1 && <Separator />}
              </div>
            ))}
          </RadioGroup>

          <Link href="/account/addresses/new" className="self-center underline">
            Add new address
          </Link>
        </CardContent>

        <CardAction></CardAction>
      </Card>

      <Button type="submit">Continue to Payment</Button>
    </form>
  );
};

export default ShippingStep;

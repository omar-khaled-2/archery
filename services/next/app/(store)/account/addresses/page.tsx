
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "../../action";
import { AddressDto } from "@/dto/address";
import { AddressCard } from "@/components/address-card";
import AddressList from "./address-list";



export default async function AddressesPage() {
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
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Saved Addresses</CardTitle>
          <Button asChild>
            <Link href="/account/addresses/new">Add New Address</Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <AddressList addresses={addresses} />
      </CardContent>
    </Card>
  );
}

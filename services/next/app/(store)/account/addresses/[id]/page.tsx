import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { getCurrentUserAddress, updateAddress } from "../../../action";
import Link from "next/link";


const governorates = [
  "Cairo",
  "Alexandria",
  "Giza",
  "Dakahlia",
  "Red Sea",
  "Beheira",
  "Fayoum",
  "Gharbia",
  "Ismailia",
  "Menofia",
  "Minya",
  "Qaliubiya",
  "New Valley",
  "Suez",
  "Aswan",
  "Assiut",
  "Beni Suef",
  "Port Said",
  "Damietta",
  "Sharkia",
  "South Sinai",
  "Kafr El Sheikh",
  "Matruh",
  "Luxor",
  "Qena",
  "North Sinai",
  "Sohag",
];
export default async function EditAddressPage(props: PageProps<"/account/addresses/[id]">) {

  const params = await props.params
  const searchParams = await props.searchParams

  const redirect = searchParams['redirect']
  const address = await getCurrentUserAddress(params.id);

  

  return (
    <Card>
      <CardHeader>
        <CardTitle>Edit Address</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={updateAddress} className="space-y-4">
          <input type="hidden" name="id" value={address.id} />
          {redirect && <input type="hidden" name="redirect" value={redirect} />}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Address Type</Label>
              <Select name="type" defaultValue={address.type}>
                <SelectTrigger id="type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="home">Home</SelectItem>
                  <SelectItem value="work">Work</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">Address Name</Label>
              <Input id="name" name="name" defaultValue={address.name} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="street">Street Address</Label>
            <Input id="street" name="street" defaultValue={address.street} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="district">District / Area</Label>
            <Input
              id="district"
              name="district"
              defaultValue={address.district}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input id="city" name="city" defaultValue={address.city} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="governorate">Governorate</Label>
              <Select name="governorate" defaultValue={address.governorate}>
                <SelectTrigger id="governorate">
                  <SelectValue placeholder="Select governorate" />
                </SelectTrigger>
                <SelectContent>
                  {governorates.map((gov) => (
                    <SelectItem key={gov} value={gov}>
                      {gov}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="buildingNumber">Building No.</Label>
              <Input
                id="buildingNumber"
                name="buildingNumber"
                defaultValue={address.buildingNumber ?? ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="floor">Floor</Label>
              <Input
                id="floor"
                name="floor"
                defaultValue={address.floor ?? ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apartment">Apartment</Label>
              <Input
                id="apartment"
                name="apartment"
                defaultValue={address.apartment ?? ""}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="postalCode">Postal Code</Label>
            <Input
              id="postalCode"
              name="postalCode"
              defaultValue={address.postalCode ?? ""}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phoneNumber">Phone Number</Label>
            <Input
              id="phoneNumber"
              name="phoneNumber"
              defaultValue={address.phoneNumber}
              pattern="^(\+20)?1[0-9]{9}$"
              title="Enter a valid Egyptian mobile number (e.g. +201234567890)"
            />
          </div>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" asChild>
              <Link href="/account/addresses">Cancel</Link>
            </Button>
            <Button type="submit">Update Address</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

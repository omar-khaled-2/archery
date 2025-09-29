import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import clsx from "clsx";
import { AddressDto } from "@/dto/address";


interface AddressCardProps {
  address: AddressDto;
  className?: string;
  onDelete:() => void
}

export function AddressCard({
  address,
  className,
  onDelete
}: AddressCardProps) {
  return (
    <Card
      className={clsx("relative transition shadow-none border-none", className)}
    >
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="flex items-center gap-2">
          <CardTitle className="capitalize text-base">{address.type}</CardTitle>
          <Badge variant="outline">{address.governorate}</Badge>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link href={`/account/addresses/${address.id}`}>Edit</Link>
          </Button>
          <Button variant="outline" size="sm" onClick={onDelete} className="text-destructive">
            Delete
          </Button>
        </div>
      </CardHeader>

      <CardContent className="text-sm">
        <p className="font-medium">{address.name}</p>
        <p className="text-muted-foreground">
          {address.street}, {address.district}
          <br />
          {address.city}, {address.governorate}
          {address.postalCode ? `, ${address.postalCode}` : ""}
          <br />
          {address.buildingNumber ? `Building ${address.buildingNumber}, ` : ""}
          {address.floor ? `Floor ${address.floor}, ` : ""}
          {address.apartment ? `Apartment ${address.apartment}` : ""}
        </p>
        <p className="mt-2">📞 {address.phoneNumber}</p>
      </CardContent>
    </Card>
  );
}

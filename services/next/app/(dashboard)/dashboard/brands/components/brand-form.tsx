import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createBrand } from "../../actions";

export function BrandForm() {
  return (
    <form action={createBrand} className="space-y-8 w-full">
      <div className="space-y-2">
        <Label>Name</Label>
        <Input name="name" />
      </div>
      <Button className="ml-auto" type="submit">
        Create
      </Button>
    </form>
  );
}

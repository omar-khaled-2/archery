import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createCategory } from "../../actions";

export function CategoryForm() {
  return (
    <form action={createCategory} className="space-y-8 w-full">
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

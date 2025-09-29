"use client";
import { createCategory } from "@/app/(dashboard)/dashboard/actions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CategoryDto } from "@/dto/category";

interface EditCategoryDialogProps {
  category: CategoryDto;
}

export default function EditCategoryDialog({
  category,
}: EditCategoryDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <p className="cursor-pointer">{category.id}</p>
      </DialogTrigger>
      <DialogContent className="max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New</DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>

        <form action={createCategory} className="flex flex-col gap-4">
          <div className="grid gap-3">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              required
              defaultValue={category.name}
            />
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="submit">Edit</Button>
            </DialogClose>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

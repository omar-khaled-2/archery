// import { Heading } from "@/components/ui/heading"
import { Separator } from "@/components/ui/separator";
import { BrandForm } from "../components/brand-form";

export const metadata = {
  title: "Add Category",
};

export default async function AddCategoryPage() {
  return (
    <div className="flex-col">
      <div className="flex-1 space-y-4 p-8 pt-6">
        <Separator />
        <BrandForm />
      </div>
    </div>
  );
}

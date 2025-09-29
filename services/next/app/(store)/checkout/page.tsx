import { redirect } from "next/navigation";
export const dynamic = "force-dynamic";
const CheckoutPage = () => {
  redirect("/checkout/shipping");
};

export default CheckoutPage;

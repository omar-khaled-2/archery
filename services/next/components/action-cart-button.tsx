"use client";

import { useState, useTransition } from "react";
import { Button } from "./ui/button";
import { ShoppingCart } from "lucide-react";
import { addToCart, removeFromCart } from "@/app/(store)/action";
import clsx from "clsx";

interface ActionCartButtonProps {
  productId: string;
  classname?: string;
  action: "add" | "remove";
}
export function ActionCartButton({
  productId,
  classname,
  action: initialAction,
}: ActionCartButtonProps) {
  const [isPending, startTransition] = useTransition();
  const [action, setAction] = useState(initialAction);

  const handleClick = () => {
    startTransition(() =>
      action === "add" ? addToCart(productId) : removeFromCart(productId),
    );
    setAction(action === "add" ? "remove" : "add");
  };
  return (
    <Button
      onClick={handleClick}
      className={clsx("flex flex-row items-center gap-4", classname)}
      disabled={isPending}
    >
      <ShoppingCart className="w-4 h-4" />
      <p>{action === "add" ? "Add to Cart" : "Remove from Cart"}</p>
    </Button>
  );
}

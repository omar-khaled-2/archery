"use client";

import { useState, useTransition } from "react";
import { Button } from "./ui/button";
import { Heart } from "lucide-react";
import { addToWishlist, removeFromWishlist } from "@/app/(store)/action";
import clsx from "clsx";

interface AddToWishlistButtonProps {
  productId: string;
  classname?: string;
  isFav: boolean;
}

export function AddToWishlistButton({
  productId,
  classname,
  isFav: initialState,
}: AddToWishlistButtonProps) {
  const [isFav, setIsFav] = useState(initialState);
  const [isPending, startTransition] = useTransition();

  const handleClick = async () => {
    if (isFav) {
      setIsFav(false);
      startTransition(() => removeFromWishlist(productId));
    } else {
      setIsFav(true);
      startTransition(() => addToWishlist(productId));
    }
  };

  return (
    <Button
      onClick={handleClick}
      variant="ghost"
      className={classname}
      size="icon"
      disabled={isPending}
    >
      <Heart className={clsx("w-6 h-6", isFav && "text-red-500")} />
    </Button>
  );
}

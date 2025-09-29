'use client'
import { useState } from "react"
import WishlistProductCard from "./wishlist-product-card"
import { ProductWishlistCardDto } from "@/dto/product"
import { removeFromWishlist } from "@/app/(store)/action"

interface WishListProps{
    items:ProductWishlistCardDto[]
}

const Wishlist:React.FC<WishListProps> = ({items:initialItems}) => {
    const [items,setItems] = useState<ProductWishlistCardDto[]>(initialItems)

    const handleRemove = async(id:string) => {
        await removeFromWishlist(id)
        setItems(items.filter(item => item.id !== id))
    }
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item) => (
            <WishlistProductCard item={item} key={item.id} onRemove={() => handleRemove(item.id)} />
          ))}
        </div>
    )
}


export default Wishlist
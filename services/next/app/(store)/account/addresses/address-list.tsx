"use client"
import { AddressCard } from "@/components/address-card"
import { AddressDto } from "@/dto/address"
import React, { useState } from "react"
import { deleteAddress } from "../../action"

interface AddressListProps{
    addresses: AddressDto[]
}
const AddressList:React.FC<AddressListProps> = ({addresses:initialState}) => {

    const [addresses,setAddresses] = useState(initialState)

    const handleDelete = async(id:string) => {
        await deleteAddress(id)
        setAddresses(addresses.filter((address) => address.id !== id))
    }
    return     <div >
          {addresses.map((address) => (
            <AddressCard key={address.id} address={address} onDelete={() => handleDelete(address.id)} />
          ))}
        </div>
}

export default AddressList
"use server";
import { getDataSource } from "@/data-source";
import { CartItemDto } from "@/dto/product";
import Address from "@/entities/Address";
import CartItem from "@/entities/CartItem";
import Order from "@/entities/Order";
import OrderItem from "@/entities/OrderItem";
import Product from "@/entities/Product";
import User from "@/entities/User";
import { getSigned } from "@/lib/get-signed-url";
import jwt from "jsonwebtoken";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { da } from "zod/v4/locales";

export async function addToCart(productId: string) {
  const user = await getCurrentUser();
  const dataSource = await getDataSource();
  const productRepositry = dataSource.getRepository(Product);
  const product = await productRepositry.findOneOrFail({
    where: { id: productId },
  });
  const cartItemRepositry = dataSource.getRepository(CartItem);
  const cartItem = new CartItem();
  cartItem.user = user;
  cartItem.product = product;
  await cartItemRepositry.save(cartItem);
}

export async function removeFromCart(productId: string) {
  const user = await getUserIdFromCookies();
  const dataSource = await getDataSource();
  const cartItemRepositry = dataSource.getRepository(CartItem);
  await cartItemRepositry.delete({
    product: { id: productId },
    user: { id: user },
  });
}

export async function getUserIdFromCookies():Promise<number> {
  
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token").value;
  const { userId } = jwt.verify(token, process.env.JWT_SECRET!);
  return userId;
}
export async function getCurrentUser(): Promise<User | null> {
  try{
  const userId = await getUserIdFromCookies();
  const dataSource = await getDataSource();
  const userRepositry = dataSource.getRepository(User);
  const user = userRepositry.findOneOrFail({ where: { id: userId } });
  return user;
  }catch{
    return null
  }

}

export async function changeCurrentUserName(formData: FormData) {
  const firstName = formData.get("first_name") as string;
  const lastName = formData.get("last_name") as string;
  const dataSource = await getDataSource();
  const userRepositry = dataSource.getRepository(User);
  const userId = await getUserIdFromCookies();

  await userRepositry.update(
    { id: userId },
    {
      firstName,
      lastName,
    },
  );

  revalidatePath("account/profile");
}

export async function addNewAddress(formData: FormData) {
  const user = await getCurrentUser();
  const dataSource = await getDataSource();
  const addressRepository = dataSource.getRepository(Address);

  const address = new Address();

  address.type = formData.get("type") as "home" | "work" | "other";
  address.name = formData.get("name") as string;
  address.street = formData.get("street") as string;
  address.district = formData.get("district") as string;
  address.city = formData.get("city") as string;
  address.governorate = formData.get("governorate") as string;
  address.buildingNumber = formData.get("buildingNumber") as string | null;
  address.floor = formData.get("floor") as string | null;
  address.apartment = formData.get("apartment") as string | null;
  address.postalCode = formData.get("postalCode") as string | null;
  address.phoneNumber = formData.get("phoneNumber") as string;

  address.user = user;

  await addressRepository.save(address);

  redirect("/account/addresses");
}

export async function getCurrentUserAddress(id: string) {
  const userId = await getUserIdFromCookies();
  const dataSource = await getDataSource();
  const addressRepositry = dataSource.getRepository(Address);

  const address = await addressRepositry.findOneOrFail({
    where: { user: { id: userId }, id },
  });
  return address;
}

export async function updateAddress(formData: FormData) {
  const dataSource = await getDataSource();
  const addressRepo = dataSource.getRepository(Address);

  const id = formData.get("id") as string;

  const address = await addressRepo.findOne({ where: { id } });
  if (!address) {
    throw new Error("Address not found");
  }
  const redirect_link = formData.get("redirect") as string;
  address.type = formData.get("type") as "home" | "work" | "other";
  address.name = formData.get("name") as string;
  address.street = formData.get("street") as string;
  address.district = formData.get("district") as string;
  address.city = formData.get("city") as string;
  address.governorate = formData.get("governorate") as string;
  address.buildingNumber = (formData.get("buildingNumber") as string) || null;
  address.floor = (formData.get("floor") as string) || null;
  address.apartment = (formData.get("apartment") as string) || null;
  address.postalCode = (formData.get("postalCode") as string) || null;
  address.phoneNumber = formData.get("phoneNumber") as string;
  await addressRepo.save(address);

  if(redirect_link){
    redirect(redirect_link);
  }

}

export const addToWishlist = async (productId: string) => {
  const userId = await getUserIdFromCookies();
  const dataSource = await getDataSource();
  await dataSource
    .createQueryBuilder()
    .relation(User, "wishlist")
    .of(userId)
    .add(productId);
};

export const removeFromWishlist = async (productId: string) => {
  const userId = await getUserIdFromCookies();
  const dataSource = await getDataSource();
  await dataSource
    .createQueryBuilder()
    .relation(User, "wishlist")
    .of(userId)
    .remove(productId);
};

export async function getCartItems() {
  const user = await getCurrentUser();
  const result = await user.cart;

  const items: CartItemDto[] = await Promise.all(
    result.map(async (item: CartItem) => {
      return {
        id: item.id,
        name: item.product.name,
        brand: {
          id: item.product.brand.id,
          name: item.product.brand.name,
        },
        category: {
          id: item.product.category.id,
          name: item.product.category.name,
        },
        imageUrl: await getSigned(item.product.imageKey),
        price: item.product.price,
        quantity: item.quantity,
        stock: item.product.inventory.quantity,
      };
    }),
  );
  return items;
}

export const removeCartItem = async (id: number) => {
  const userId = await getUserIdFromCookies();
  const dataSource = await getDataSource();
  const cartItemRepositry = dataSource.getRepository(CartItem);
  await cartItemRepositry.delete({ id, user: { id: userId } });
};

export const updateCartItem = async (id: number, quantity: number) => {
  const userId = await getUserIdFromCookies();
  const dataSource = await getDataSource();
  const cartItemRepositry = dataSource.getRepository(CartItem);
  await cartItemRepositry.update({ id, user: { id: userId } }, { quantity });
};

export const getCategories = async () => {
  const dataSource = await getDataSource();
  const categoryRepositry = dataSource.getRepository("Category");
  const categories = await categoryRepositry.find();
  return categories.map((category) => category.name);
};

export const getBrands = async () => {
  const dataSource = await getDataSource();
  const brandRepositry = dataSource.getRepository("Brand");
  const brands = await brandRepositry.find();
  return brands.map((brand) => brand.name);
};

export const getPriceRange = async () => {
  const dataSource = await getDataSource();
  const result = await dataSource
    .getRepository(Product)
    .createQueryBuilder("product")
    .select("MAX(product.price)", "max")
    .addSelect("MIN(product.price)", "min")
    .getRawOne();

  return [result.min, result.max];
};

export const selectCheckoutAddress = async (formData: FormData) => {
  const addressId = formData.get("address") as string;
  const cookieStore = await cookies();
  cookieStore.set("checkout_address", addressId);
  redirect("/checkout/payment");
};


export const checkout = async(formData:FormData) => {
  const dataSource = await getDataSource()
  const user = await getCurrentUser();
  const cookieStore = await cookies();
  const addressId = cookieStore.get("checkout_address").value;
  const addressRepository = dataSource.getRepository(Address);
  const address = await addressRepository.findOneOrFail({where:{id:addressId}})
  const cartItemRepositry = dataSource.getRepository(CartItem)
  const items = await cartItemRepositry.find({where:{user:{id:user.id}}})
  const orderRepository = dataSource.getRepository(Order)
  const orderItemRepository = dataSource.getRepository(OrderItem)

  const totalPrice = items.reduce((acc:number,item:CartItem) => {
    return acc + item.product.price * item.quantity
  },0)

  const order = new Order()
  order.shippingAddress = address
  order.total = totalPrice
  order.user = user

  await orderRepository.save(order)



  
  const orderItems = items.map((item:CartItem) => {
    const orderItem = new OrderItem()
    orderItem.product = item.product
    orderItem.quantity = item.quantity
    orderItem.order = order
    orderItem.price = item.product.price
    
    return orderItem
  })





  await orderItemRepository.insert(orderItems)

  await cartItemRepositry.delete({user:{id:user.id}})



}

export const deleteAddress = async (id: string) => {
  const user = await getCurrentUser();
  const dataSource = await getDataSource();
  const addressRepositry = dataSource.getRepository(Address);
  await addressRepositry.delete({ id , user});
};



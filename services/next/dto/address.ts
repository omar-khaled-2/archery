export type AddressDto = {
  id: string
  type: "home" | "work" | "other";
  name: string;
  street: string;
  district: string;
  city: string;
  governorate: string;
  buildingNumber: string;
  floor: string;
  apartment: string;
  postalCode: string;
  phoneNumber: string;
};
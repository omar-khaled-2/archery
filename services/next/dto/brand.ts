import Brand from "@/entities/Brand";

export type BrandDto = {
  id: number;
  name: string;
};

export function toBrandDto(brand: Brand): BrandDto {
  return {
    id: brand.id,
    name: brand.name,
  };
}

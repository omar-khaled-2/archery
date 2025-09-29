import Category from "@/entities/Category";

export type CategoryDto = {
  id: number;
  name: string;
};

export function toCategoryDto(category: Category): CategoryDto {
  return {
    id: category.id,
    name: category.name,
  };
}

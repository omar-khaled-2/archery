"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Star, ShoppingCart, Filter, Grid, List, Search } from "lucide-react";

import { useRouter, useSearchParams } from "next/navigation";
import { getBrands, getCategories, getPriceRange } from "../action";

export default function ProductsPage({ children }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateQuery = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    router.push(`?${params.toString()}`);
  };

  const removeQuery = (key: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete(key);
    router.push(`?${params.toString()}`);
  };

  const selectedCategories = searchParams.get("categories")?.split(",") || [];
  const selectedBrands = searchParams.get("brands")?.split(",") || [];
  const searchTerm = searchParams.get("searchTerm") || "";
  const [priceLimits, setPriceLimits] = useState([0, 0]);
  const [priceRange, setPriceRange] = useState([0, 0]);
  const [searchTermTemp, setSearchTermTemp] = useState(searchTerm);

  const [sortBy, setSortBy] = useState("popularity");

  const timeout = useRef(null);
  useEffect(() => {
    clearTimeout(timeout.current);
    timeout.current = setTimeout(() => {
      if (searchTermTemp === searchTerm) return;
      if (searchTermTemp === "") removeQuery("searchTerm");
      updateQuery("searchTerm", searchTermTemp);
    }, 1000);
  }, [searchTermTemp]);

  const [brands, setBrands] = useState([]);

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories().then(setCategories);
    getBrands().then(setBrands);
    getPriceRange().then(setPriceRange);
  }, []);

  const handleCategoryChange = (category: string, checked: boolean) => {
    if (checked) {
      updateQuery("categories", [...selectedCategories, category].join(","));
    } else {
      const newSelectedCategories = selectedCategories.filter(
        (c) => c !== category,
      );
      if (newSelectedCategories.length === 0) removeQuery("categories");
      else updateQuery("categories", newSelectedCategories.join(","));
    }
  };

  const handleBrandChange = (brand: string, checked: boolean) => {
    if (checked) {
      updateQuery("brands", [...selectedBrands, brand].join(","));
    } else {
      const newSelectedBrands = selectedBrands.filter((b) => b !== brand);
      if (newSelectedBrands.length === 0) removeQuery("brands");
      else updateQuery("brands", newSelectedBrands.join(","));
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">All Products</h1>
        <p className="text-muted-foreground">
          Discover our complete collection of premium archery equipment
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="lg:w-64 space-y-6">
          <div className="bg-card p-6 rounded-lg border">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filters
            </h3>

            {/* Search */}
            <div className="mb-6">
              <Label
                htmlFor="search"
                className="text-sm font-medium mb-2 block"
              >
                Search Products
              </Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  id="search"
                  value={searchTermTemp}
                  onChange={(event) => setSearchTermTemp(event.target.value)}
                  placeholder="Search..."
                  className="pl-10"
                />
              </div>
            </div>

            {/* Price Range */}
            {priceLimits[0] !== priceLimits[1] && (
              <div className="mb-6">
                <Label className="text-sm font-medium mb-3 block">
                  Price Range: ${priceRange[0]} - ${priceRange[1]}
                </Label>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={priceLimits[1]}
                  min={priceLimits[0]}
                  step={10}
                  className="mb-2"
                />
              </div>
            )}

            {/* Categories */}
            <div className="mb-6">
              <Label className="text-sm font-medium mb-3 block">
                Categories
              </Label>
              <div className="space-y-2">
                {categories.map((category) => (
                  <div key={category} className="flex items-center space-x-2">
                    <Checkbox
                      id={category}
                      checked={selectedCategories.includes(category)}
                      onCheckedChange={(checked) =>
                        handleCategoryChange(category, checked as boolean)
                      }
                    />
                    <Label
                      htmlFor={category}
                      className="text-sm cursor-pointer"
                    >
                      {category}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Brands */}
            <div className="mb-6">
              <Label className="text-sm font-medium mb-3 block">Brands</Label>
              <div className="space-y-2">
                {brands.map((brand) => (
                  <div key={brand} className="flex items-center space-x-2">
                    <Checkbox
                      id={brand}
                      checked={selectedBrands.includes(brand)}
                      onCheckedChange={(checked) =>
                        handleBrandChange(brand, checked as boolean)
                      }
                    />
                    <Label htmlFor={brand} className="text-sm cursor-pointer">
                      {brand}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <Button
              variant="outline"
              className="w-full bg-transparent"
              onClick={() => {}}
            >
              Clear All Filters
            </Button>
          </div>
        </div>

        {/* Products Section */}
        <div className="flex flex-col flex-1">
          <div className="flex items-center gap-2 self-end">
            <Label htmlFor="sort" className="text-sm">
              Sort by:
            </Label>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popularity">Popularity</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

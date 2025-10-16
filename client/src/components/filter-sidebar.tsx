import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { X, SlidersHorizontal } from "lucide-react";
import type { CarFilters } from "@shared/schema";

type FilterSidebarProps = {
  filters: CarFilters;
  onFiltersChange: (filters: CarFilters) => void;
  manufacturers: string[];
  onClose?: () => void;
  isMobile?: boolean;
};

export function FilterSidebar({ 
  filters, 
  onFiltersChange, 
  manufacturers,
  onClose,
  isMobile 
}: FilterSidebarProps) {
  const [priceRange, setPriceRange] = useState<[number, number]>([
    filters.minPrice || 5000,
    filters.maxPrice || 50000,
  ]);

  const [horsepowerRange, setHorsepowerRange] = useState<[number, number]>([
    filters.minHorsepower || 100,
    filters.maxHorsepower || 500,
  ]);

  const updateFilter = (key: keyof CarFilters, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFiltersChange({});
    setPriceRange([5000, 50000]);
    setHorsepowerRange([100, 500]);
  };

  const hasActiveFilters = Object.keys(filters).length > 0;

  return (
    <Card className="h-fit">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5" />
          Filters
        </CardTitle>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              data-testid="button-clear-filters"
            >
              Clear All
            </Button>
          )}
          {isMobile && onClose && (
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Manufacturer */}
        <div className="space-y-2">
          <Label htmlFor="manufacturer">Manufacturer</Label>
          <Select
            value={filters.make || "all"}
            onValueChange={(value) => updateFilter("make", value === "all" ? undefined : value)}
          >
            <SelectTrigger id="manufacturer" data-testid="select-manufacturer">
              <SelectValue placeholder="All Manufacturers" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Manufacturers</SelectItem>
              {manufacturers.map((make) => (
                <SelectItem key={make} value={make}>
                  {make}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Fuel Type */}
        <div className="space-y-2">
          <Label htmlFor="fuelType">Fuel Type</Label>
          <Select
            value={filters.fuelType || "all"}
            onValueChange={(value) => updateFilter("fuelType", value === "all" ? undefined : value)}
          >
            <SelectTrigger id="fuelType" data-testid="select-fuel-type">
              <SelectValue placeholder="All Fuel Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Fuel Types</SelectItem>
              <SelectItem value="Petrol">Petrol</SelectItem>
              <SelectItem value="Diesel">Diesel</SelectItem>
              <SelectItem value="Hybrid">Hybrid</SelectItem>
              <SelectItem value="Electric">Electric</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Body Type */}
        <div className="space-y-2">
          <Label htmlFor="bodyType">Body Type</Label>
          <Select
            value={filters.bodyType || "all"}
            onValueChange={(value) => updateFilter("bodyType", value === "all" ? undefined : value)}
          >
            <SelectTrigger id="bodyType" data-testid="select-body-type">
              <SelectValue placeholder="All Body Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Body Types</SelectItem>
              <SelectItem value="Sedan">Sedan</SelectItem>
              <SelectItem value="Hatchback">Hatchback</SelectItem>
              <SelectItem value="SUV">SUV</SelectItem>
              <SelectItem value="Coupe">Coupe</SelectItem>
              <SelectItem value="Estate">Estate</SelectItem>
              <SelectItem value="Convertible">Convertible</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Drivetrain */}
        <div className="space-y-2">
          <Label htmlFor="drivetrain">Drivetrain</Label>
          <Select
            value={filters.drivetrain || "all"}
            onValueChange={(value) => updateFilter("drivetrain", value === "all" ? undefined : value)}
          >
            <SelectTrigger id="drivetrain" data-testid="select-drivetrain">
              <SelectValue placeholder="All Drivetrains" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Drivetrains</SelectItem>
              <SelectItem value="FWD">FWD</SelectItem>
              <SelectItem value="RWD">RWD</SelectItem>
              <SelectItem value="AWD">AWD</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Price Range */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Price Range</Label>
            <span className="text-sm text-muted-foreground">
              £{priceRange[0].toLocaleString()} - £{priceRange[1].toLocaleString()}
            </span>
          </div>
          <Slider
            min={1000}
            max={100000}
            step={1000}
            value={priceRange}
            onValueChange={(value) => {
              setPriceRange(value as [number, number]);
              updateFilter("minPrice", value[0]);
              updateFilter("maxPrice", value[1]);
            }}
            data-testid="slider-price"
          />
        </div>

        {/* Horsepower Range */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Horsepower</Label>
            <span className="text-sm text-muted-foreground">
              {horsepowerRange[0]} - {horsepowerRange[1]} HP
            </span>
          </div>
          <Slider
            min={50}
            max={800}
            step={10}
            value={horsepowerRange}
            onValueChange={(value) => {
              setHorsepowerRange(value as [number, number]);
              updateFilter("minHorsepower", value[0]);
              updateFilter("maxHorsepower", value[1]);
            }}
            data-testid="slider-horsepower"
          />
        </div>

        {/* Year Range */}
        <div className="space-y-2">
          <Label htmlFor="minYear">Minimum Year</Label>
          <Input
            id="minYear"
            type="number"
            placeholder="e.g., 2015"
            value={filters.minYear || ""}
            onChange={(e) => updateFilter("minYear", e.target.value ? parseInt(e.target.value) : undefined)}
            data-testid="input-min-year"
          />
        </div>
      </CardContent>
    </Card>
  );
}

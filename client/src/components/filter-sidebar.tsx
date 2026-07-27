import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SlidersHorizontal } from "lucide-react";
import type { CarFilters } from "@shared/schema";

type FilterSidebarProps = {
  filters: CarFilters;
  onFiltersChange: (filters: CarFilters) => void;
  manufacturers: string[];
  isMobile?: boolean;
  onClose?: () => void;
};

export function FilterSidebar({
  filters,
  onFiltersChange,
  manufacturers,
  isMobile,
  onClose,
}: FilterSidebarProps) {
  const [priceRange, setPriceRange] = useState<[number, number]>([
    filters.minPrice ?? 1000,
    filters.maxPrice ?? 60000,
  ]);
  const [horsepowerRange, setHorsepowerRange] = useState<[number, number]>([
    filters.minHorsepower ?? 50,
    filters.maxHorsepower ?? 600,
  ]);

  const update = (key: keyof CarFilters, value: any) => {
    onFiltersChange({ ...filters, [key]: value || undefined });
  };

  const clearAll = () => {
    onFiltersChange({});
    setPriceRange([1000, 60000]);
    setHorsepowerRange([50, 600]);
  };

  const hasActive = Object.keys(filters).filter((k) => filters[k as keyof CarFilters]).length > 0;

  const content = (
    <div className="space-y-5">
      {/* Manufacturer */}
      <div className="space-y-2">
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Manufacturer</Label>
        <Select value={filters.make ?? "all"} onValueChange={(v) => update("make", v === "all" ? undefined : v)}>
          <SelectTrigger data-testid="select-manufacturer">
            <SelectValue placeholder="All Makes" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Makes</SelectItem>
            {manufacturers.map((m) => (
              <SelectItem key={m} value={m}>{m}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Separator />

      {/* Fuel Type */}
      <div className="space-y-2">
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Fuel Type</Label>
        <Select value={filters.fuelType ?? "all"} onValueChange={(v) => update("fuelType", v === "all" ? undefined : v)}>
          <SelectTrigger data-testid="select-fuel-type">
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
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Body Type</Label>
        <Select value={filters.bodyType ?? "all"} onValueChange={(v) => update("bodyType", v === "all" ? undefined : v)}>
          <SelectTrigger data-testid="select-body-type">
            <SelectValue placeholder="All Body Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Body Types</SelectItem>
            <SelectItem value="Hatchback">Hatchback</SelectItem>
            <SelectItem value="Sedan">Sedan</SelectItem>
            <SelectItem value="Estate">Estate</SelectItem>
            <SelectItem value="SUV">SUV</SelectItem>
            <SelectItem value="Coupe">Coupe</SelectItem>
            <SelectItem value="Convertible">Convertible</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Drivetrain */}
      <div className="space-y-2">
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Drivetrain</Label>
        <Select value={filters.drivetrain ?? "all"} onValueChange={(v) => update("drivetrain", v === "all" ? undefined : v)}>
          <SelectTrigger data-testid="select-drivetrain">
            <SelectValue placeholder="All Drivetrains" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Drivetrains</SelectItem>
            <SelectItem value="FWD">Front-Wheel Drive</SelectItem>
            <SelectItem value="RWD">Rear-Wheel Drive</SelectItem>
            <SelectItem value="AWD">All-Wheel Drive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator />

      {/* Price Range */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Price Range</Label>
          <span className="text-xs text-muted-foreground font-medium">
            £{priceRange[0].toLocaleString()} – £{priceRange[1].toLocaleString()}
          </span>
        </div>
        <Slider
          min={500}
          max={80000}
          step={500}
          value={priceRange}
          onValueChange={(v) => {
            setPriceRange(v as [number, number]);
            onFiltersChange({ ...filters, minPrice: v[0], maxPrice: v[1] });
          }}
          data-testid="slider-price"
        />
      </div>

      {/* Horsepower */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Power</Label>
          <span className="text-xs text-muted-foreground font-medium">
            {horsepowerRange[0]}–{horsepowerRange[1]} HP
          </span>
        </div>
        <Slider
          min={50}
          max={700}
          step={10}
          value={horsepowerRange}
          onValueChange={(v) => {
            setHorsepowerRange(v as [number, number]);
            onFiltersChange({ ...filters, minHorsepower: v[0], maxHorsepower: v[1] });
          }}
          data-testid="slider-horsepower"
        />
      </div>

      <Separator />

      {/* Year */}
      <div className="space-y-2">
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Year From</Label>
        <Select
          value={filters.minYear?.toString() ?? "all"}
          onValueChange={(v) => update("minYear", v === "all" ? undefined : parseInt(v))}
        >
          <SelectTrigger data-testid="select-min-year">
            <SelectValue placeholder="Any Year" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Year</SelectItem>
            {[2005, 2008, 2010, 2012, 2014, 2016, 2018, 2019, 2020, 2021, 2022].map((y) => (
              <SelectItem key={y} value={y.toString()}>{y}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {hasActive && (
        <>
          <Separator />
          <Button variant="outline" size="sm" className="w-full" onClick={clearAll} data-testid="button-clear-filters">
            Clear All Filters
          </Button>
        </>
      )}
    </div>
  );

  if (isMobile) {
    return (
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </h2>
        </div>
        {content}
      </div>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3 flex flex-row items-center justify-between gap-2 flex-wrap space-y-0">
        <CardTitle className="text-base font-semibold flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </CardTitle>
        {hasActive && (
          <Button variant="ghost" size="sm" onClick={clearAll} className="h-7 text-xs" data-testid="button-clear-filters">
            Clear All
          </Button>
        )}
      </CardHeader>
      <CardContent className="pt-0">
        {content}
      </CardContent>
    </Card>
  );
}

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Grid3x3, List, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FilterSidebar } from "@/components/filter-sidebar";
import { CarCard } from "@/components/car-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import type { Car, CarFilters, SortOption } from "@shared/schema";

export default function Home() {
  const [filters, setFilters] = useState<CarFilters>({});
  const [sortBy, setSortBy] = useState<SortOption>("rating-desc");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [compareList, setCompareList] = useState<string[]>([]);

  const { data: cars, isLoading } = useQuery<Car[]>({
    queryKey: ["/api/cars", filters, sortBy],
  });

  const { data: manufacturers } = useQuery<string[]>({
    queryKey: ["/api/manufacturers"],
  });

  const handleSearch = () => {
    setFilters({ ...filters, search: searchQuery });
  };

  const handleCompareToggle = (carId: string) => {
    setCompareList((prev) => {
      if (prev.includes(carId)) {
        return prev.filter((id) => id !== carId);
      }
      if (prev.length >= 4) {
        return prev;
      }
      return [...prev, carId];
    });
  };

  const filteredCars = cars || [];

  return (
    <div className="min-h-screen bg-background">
      {/* Search Bar Section */}
      <div className="border-b bg-card">
        <div className="container py-6 px-4">
          <div className="max-w-3xl mx-auto space-y-3">
            <h1 className="text-3xl font-bold text-center">
              Find Your Perfect Car
            </h1>
            <p className="text-center text-muted-foreground">
              Browse {filteredCars.length}+ cars with detailed specs, ratings, and market values
            </p>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by make or model (e.g., BMW 335i)"
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  data-testid="input-search"
                />
              </div>
              <Button onClick={handleSearch} data-testid="button-search">
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-6 px-4">
        <div className="flex gap-6">
          {/* Desktop Filters */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-20">
              <FilterSidebar
                filters={filters}
                onFiltersChange={setFilters}
                manufacturers={manufacturers || []}
              />
            </div>
          </aside>

          {/* Car Grid */}
          <div className="flex-1 space-y-4">
            {/* Controls Bar */}
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="lg:hidden" data-testid="button-filters">
                      <ChevronDown className="h-4 w-4 mr-2" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 overflow-y-auto">
                    <FilterSidebar
                      filters={filters}
                      onFiltersChange={setFilters}
                      manufacturers={manufacturers || []}
                      isMobile
                    />
                  </SheetContent>
                </Sheet>

                <span className="text-sm text-muted-foreground">
                  {filteredCars.length} cars found
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* View Toggle */}
                <div className="flex items-center border rounded-md">
                  <Button
                    variant={viewMode === "grid" ? "secondary" : "ghost"}
                    size="icon"
                    onClick={() => setViewMode("grid")}
                    className="rounded-r-none"
                    data-testid="button-view-grid"
                  >
                    <Grid3x3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "secondary" : "ghost"}
                    size="icon"
                    onClick={() => setViewMode("list")}
                    className="rounded-l-none"
                    data-testid="button-view-list"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>

                {/* Sort */}
                <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
                  <SelectTrigger className="w-48" data-testid="select-sort">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rating-desc">Highest Rated</SelectItem>
                    <SelectItem value="price-asc">Price: Low to High</SelectItem>
                    <SelectItem value="price-desc">Price: High to Low</SelectItem>
                    <SelectItem value="horsepower-desc">Most Powerful</SelectItem>
                    <SelectItem value="mpg-desc">Most Efficient</SelectItem>
                    <SelectItem value="year-desc">Newest First</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Compare Bar */}
            {compareList.length > 0 && (
              <div className="bg-primary text-primary-foreground p-4 rounded-md flex items-center justify-between">
                <span className="font-medium">
                  {compareList.length} car{compareList.length > 1 ? "s" : ""} selected for comparison
                </span>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setCompareList([])}
                    data-testid="button-clear-comparison"
                  >
                    Clear
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    asChild
                    disabled={compareList.length < 2}
                    data-testid="button-compare-now"
                  >
                    <a href={`/compare?ids=${compareList.join(",")}`}>
                      Compare Now
                    </a>
                  </Button>
                </div>
              </div>
            )}

            {/* Loading State */}
            {isLoading && (
              <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" : "space-y-4"}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="h-96 w-full" />
                ))}
              </div>
            )}

            {/* Cars Grid/List */}
            {!isLoading && filteredCars.length > 0 && (
              <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" : "space-y-4"}>
                {filteredCars.map((car) => (
                  <CarCard
                    key={car.id}
                    car={car}
                    onCompare={handleCompareToggle}
                    isComparing={compareList.includes(car.id)}
                  />
                ))}
              </div>
            )}

            {/* Empty State */}
            {!isLoading && filteredCars.length === 0 && (
              <div className="text-center py-16">
                <p className="text-xl font-medium mb-2">No cars found</p>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your filters or search query
                </p>
                <Button onClick={() => setFilters({})} variant="outline">
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

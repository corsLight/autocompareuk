import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Grid3x3, List, ChevronDown, GitCompare, X } from "lucide-react";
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
import { SearchBar } from "@/components/search-bar";
import { Skeleton } from "@/components/ui/skeleton";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useCompare } from "@/contexts/compare-context";
import { Link } from "wouter";
import type { Car, CarFilters, SortOption } from "@shared/schema";

export default function Home() {
  const [filters, setFilters] = useState<CarFilters>({});
  const [sortBy, setSortBy] = useState<SortOption>("rating-desc");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const { compareIds, clearCompare } = useCompare();

  const queryFilters = { ...filters, sort: sortBy };

  const { data: cars, isLoading } = useQuery<Car[]>({
    queryKey: ["/api/cars", queryFilters],
  });

  const { data: manufacturers } = useQuery<string[]>({
    queryKey: ["/api/manufacturers"],
  });

  const handleSearch = (val: string) => {
    setSearchQuery(val);
    setFilters((prev) => ({ ...prev, search: val || undefined }));
  };

  const filteredCars = cars || [];

  return (
    <div className="min-h-screen bg-background">
      {/* Search Header */}
      <div className="border-b bg-card">
        <div className="container py-8 px-4">
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="text-center space-y-1">
              <h1 className="text-3xl font-bold">UK Used Car Research</h1>
              <p className="text-muted-foreground">
                Compare specs, reliability, running costs and market values for every generation
              </p>
            </div>
            <div className="flex gap-2">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onSearch={handleSearch}
              />
              <Button onClick={() => handleSearch(searchQuery)} data-testid="button-search">
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Compare Bar (sticky) */}
      {compareIds.length > 0 && (
        <div className="sticky top-16 z-40 border-b bg-primary text-primary-foreground">
          <div className="container flex items-center justify-between gap-4 py-2.5 px-4">
            <span className="font-medium text-sm">
              {compareIds.length} car{compareIds.length > 1 ? "s" : ""} selected for comparison
            </span>
            <div className="flex gap-2 items-center">
              <Button
                variant="secondary"
                size="sm"
                onClick={clearCompare}
                className="gap-1.5 h-8"
                data-testid="button-clear-comparison"
              >
                <X className="h-3.5 w-3.5" />
                Clear
              </Button>
              <Button
                variant="secondary"
                size="sm"
                asChild
                disabled={compareIds.length < 2}
                className="gap-1.5 h-8"
                data-testid="button-compare-now"
              >
                <Link href="/compare">
                  <GitCompare className="h-3.5 w-3.5" />
                  Compare Now
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}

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

          <div className="flex-1 min-w-0 space-y-4">
            {/* Controls Bar */}
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="lg:hidden" size="sm" data-testid="button-filters">
                      <ChevronDown className="h-4 w-4 mr-2" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 overflow-y-auto pt-8">
                    <FilterSidebar
                      filters={filters}
                      onFiltersChange={setFilters}
                      manufacturers={manufacturers || []}
                      isMobile
                    />
                  </SheetContent>
                </Sheet>
                <span className="text-sm text-muted-foreground">
                  {isLoading ? "Loading…" : `${filteredCars.length} cars found`}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center border rounded-md overflow-hidden">
                  <Button
                    variant={viewMode === "grid" ? "secondary" : "ghost"}
                    size="icon"
                    onClick={() => setViewMode("grid")}
                    className="rounded-none border-0"
                    data-testid="button-view-grid"
                  >
                    <Grid3x3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "secondary" : "ghost"}
                    size="icon"
                    onClick={() => setViewMode("list")}
                    className="rounded-none border-0"
                    data-testid="button-view-list"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>

                <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
                  <SelectTrigger className="w-44" data-testid="select-sort">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rating-desc">Highest Rated</SelectItem>
                    <SelectItem value="reliability-desc">Most Reliable</SelectItem>
                    <SelectItem value="price-asc">Price: Low → High</SelectItem>
                    <SelectItem value="price-desc">Price: High → Low</SelectItem>
                    <SelectItem value="horsepower-desc">Most Powerful</SelectItem>
                    <SelectItem value="mpg-desc">Most Efficient</SelectItem>
                    <SelectItem value="year-desc">Newest First</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Loading */}
            {isLoading && (
              <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" : "space-y-3"}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className={viewMode === "grid" ? "h-96 w-full" : "h-36 w-full"} />
                ))}
              </div>
            )}

            {/* Cars */}
            {!isLoading && filteredCars.length > 0 && (
              <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" : "space-y-3"}>
                {filteredCars.map((car) => (
                  <CarCard key={car.id} car={car} viewMode={viewMode} />
                ))}
              </div>
            )}

            {/* Empty */}
            {!isLoading && filteredCars.length === 0 && (
              <div className="text-center py-20">
                <p className="text-xl font-semibold mb-2">No cars found</p>
                <p className="text-muted-foreground mb-6">Try adjusting your filters or search query</p>
                <Button onClick={() => { setFilters({}); handleSearch(""); }} variant="outline">
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

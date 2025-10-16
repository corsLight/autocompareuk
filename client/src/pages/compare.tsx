import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, Link } from "wouter";
import { ArrowLeft, X, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ValueBadge } from "@/components/value-badge";
import { RatingDisplay } from "@/components/rating-display";
import { Skeleton } from "@/components/ui/skeleton";
import type { Car } from "@shared/schema";

export default function Compare() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(location.split("?")[1]);
  const idsParam = searchParams.get("ids");
  const [selectedIds, setSelectedIds] = useState<string[]>(
    idsParam ? idsParam.split(",") : []
  );

  const { data: allCars } = useQuery<Car[]>({
    queryKey: ["/api/cars"],
  });

  const { data: comparedCars, isLoading } = useQuery<Car[]>({
    queryKey: ["/api/cars/compare", selectedIds],
    enabled: selectedIds.length > 0,
  });

  const availableCars = allCars?.filter(car => !selectedIds.includes(car.id)) || [];

  const addCar = (carId: string) => {
    if (selectedIds.length < 4 && !selectedIds.includes(carId)) {
      setSelectedIds([...selectedIds, carId]);
    }
  };

  const removeCar = (carId: string) => {
    setSelectedIds(selectedIds.filter(id => id !== carId));
  };

  const comparisonRows = [
    { label: "Overall Rating", key: "overallRating", format: (val: number) => `${val.toFixed(1)}/10` },
    { label: "Average Price", key: "averagePrice", format: (val: number) => `£${val.toLocaleString()}` },
    { label: "Value Score", key: "valueScore", isValue: true },
    { label: "Make", key: "make" },
    { label: "Model", key: "model" },
    { label: "Production Years", key: "yearRange" },
    { label: "Body Type", key: "bodyType" },
    { label: "Engine", key: "engineType" },
    { label: "Fuel Type", key: "fuelType" },
    { label: "Horsepower", key: "horsepower", format: (val: number) => `${val} HP` },
    { label: "Torque", key: "torque", format: (val: number) => `${val} Nm` },
    { label: "MPG (Combined)", key: "mpg", format: (val: number) => val ? `${val} MPG` : "N/A" },
    { label: "Drivetrain", key: "drivetrain" },
    { label: "Transmission", key: "transmission" },
    { label: "0-60 mph", key: "acceleration", format: (val: number) => val ? `${val}s` : "N/A" },
    { label: "Top Speed", key: "topSpeed", format: (val: number) => val ? `${val} mph` : "N/A" },
    { label: "Performance Rating", key: "performanceRating", format: (val: number) => val ? `${val.toFixed(1)}/10` : "N/A" },
    { label: "Reliability Rating", key: "reliabilityRating", format: (val: number) => val ? `${val.toFixed(1)}/10` : "N/A" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-6 px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Link href="/">
            <Button variant="ghost" className="gap-2" data-testid="button-back-compare">
              <ArrowLeft className="h-4 w-4" />
              Back to Browse
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Compare Cars</h1>
          <div className="w-24" /> {/* Spacer for centering */}
        </div>

        {/* Empty State */}
        {selectedIds.length === 0 && (
          <Card className="p-12 text-center">
            <h2 className="text-2xl font-semibold mb-4">No cars selected</h2>
            <p className="text-muted-foreground mb-6">
              Select up to 4 cars to compare their specifications side-by-side
            </p>
            <Link href="/">
              <Button>Browse Cars</Button>
            </Link>
          </Card>
        )}

        {/* Add Car Section */}
        {selectedIds.length > 0 && selectedIds.length < 4 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-sm font-medium">Add another car to compare</CardTitle>
            </CardHeader>
            <CardContent>
              <Select onValueChange={addCar}>
                <SelectTrigger data-testid="select-add-car">
                  <SelectValue placeholder="Select a car..." />
                </SelectTrigger>
                <SelectContent>
                  {availableCars.map((car) => (
                    <SelectItem key={car.id} value={car.id}>
                      {car.make} {car.model}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        )}

        {/* Comparison Table */}
        {selectedIds.length > 0 && (
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              {/* Car Headers */}
              <div className="grid gap-4 mb-4" style={{ gridTemplateColumns: `200px repeat(${selectedIds.length}, 1fr)` }}>
                <div /> {/* Empty corner */}
                {isLoading ? (
                  selectedIds.map((_, index) => (
                    <Skeleton key={index} className="h-64" />
                  ))
                ) : (
                  comparedCars?.map((car) => {
                    const yearRange = car.yearEnd 
                      ? `${car.yearStart}-${car.yearEnd}` 
                      : `${car.yearStart}-Present`;
                    
                    return (
                      <Card key={car.id} className="overflow-hidden">
                        <div className="aspect-video w-full overflow-hidden bg-muted">
                          <img 
                            src={car.imageUrl} 
                            alt={`${car.make} ${car.model}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="font-bold text-lg leading-tight" data-testid={`text-compare-name-${car.id}`}>
                                {car.make} {car.model}
                              </h3>
                              <p className="text-sm text-muted-foreground">{yearRange}</p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeCar(car.id)}
                              className="h-8 w-8"
                              data-testid={`button-remove-${car.id}`}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                          <RatingDisplay rating={car.overallRating} maxRating={10} size="sm" />
                        </CardContent>
                      </Card>
                    );
                  })
                )}
              </div>

              {/* Comparison Rows */}
              <Card>
                <CardContent className="p-0">
                  {comparisonRows.map((row, index) => {
                    const values = comparedCars?.map((car) => {
                      if (row.key === "yearRange") {
                        return car.yearEnd 
                          ? `${car.yearStart}-${car.yearEnd}` 
                          : `${car.yearStart}-Present`;
                      }
                      return car[row.key as keyof Car];
                    }) || [];

                    // Check if values differ for highlighting
                    const allSame = values.every((v) => v === values[0]);

                    return (
                      <div key={row.label}>
                        {index > 0 && <Separator />}
                        <div 
                          className="grid gap-4 p-4 hover-elevate"
                          style={{ gridTemplateColumns: `200px repeat(${selectedIds.length}, 1fr)` }}
                        >
                          <div className="font-medium text-sm text-muted-foreground self-center">
                            {row.label}
                          </div>
                          {values.map((value, cellIndex) => {
                            const carId = comparedCars?.[cellIndex]?.id;
                            const displayValue = row.format 
                              ? row.format(value as any)
                              : String(value || "N/A");

                            return (
                              <div 
                                key={cellIndex} 
                                className={`text-sm self-center ${!allSame ? "font-semibold" : ""}`}
                                data-testid={`cell-${row.key}-${carId}`}
                              >
                                {row.isValue ? (
                                  <ValueBadge value={String(value)} />
                                ) : (
                                  displayValue
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

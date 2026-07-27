import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft, X, GitCompare, Plus } from "lucide-react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ValueBadge } from "@/components/value-badge";
import { RatingDisplay } from "@/components/rating-display";
import { Skeleton } from "@/components/ui/skeleton";
import { useCompare } from "@/contexts/compare-context";
import type { Car } from "@shared/schema";

type RowDef = {
  label: string;
  key: string;
  format?: (v: any) => string;
  isValue?: boolean;
  isRating?: boolean;
  section?: string;
};

const specRows: RowDef[] = [
  { label: "Make", key: "make", section: "Identity" },
  { label: "Model", key: "model", section: "Identity" },
  { label: "Generation", key: "generation", section: "Identity", format: (v) => v ?? "—" },
  { label: "Trim", key: "trim", section: "Identity", format: (v) => v ?? "—" },
  { label: "Production Years", key: "yearRange", section: "Identity" },
  { label: "Body Type", key: "bodyType", section: "Identity" },

  { label: "Engine", key: "engineType", section: "Engine & Performance" },
  { label: "Engine Size", key: "engineSize", section: "Engine & Performance", format: (v) => v ? `${v}L` : "—" },
  { label: "Fuel Type", key: "fuelType", section: "Engine & Performance" },
  { label: "Power", key: "horsepower", section: "Engine & Performance", format: (v) => `${v} HP` },
  { label: "Torque", key: "torque", section: "Engine & Performance", format: (v) => `${v} Nm` },
  { label: "Drivetrain", key: "drivetrain", section: "Engine & Performance" },
  { label: "Transmission", key: "transmission", section: "Engine & Performance" },
  { label: "0–60 mph", key: "acceleration", section: "Engine & Performance", format: (v) => v ? `${v}s` : "—" },
  { label: "Top Speed", key: "topSpeed", section: "Engine & Performance", format: (v) => v ? `${v} mph` : "—" },

  { label: "MPG (Combined)", key: "mpg", section: "Efficiency", format: (v) => v ? `${v} MPG` : "—" },
  { label: "CO₂ Emissions", key: "co2Emissions", section: "Efficiency", format: (v) => v ? `${v} g/km` : "—" },
  { label: "Annual Road Tax", key: "annualRoadTax", section: "Efficiency", format: (v) => v ? `£${v}/yr` : "—" },
  { label: "Est. Fuel Cost", key: "estimatedFuelCost", section: "Efficiency", format: (v) => v ? `£${v.toLocaleString()}/yr` : "—" },
  { label: "Est. Service Cost", key: "estimatedServiceCost", section: "Efficiency", format: (v) => v ? `£${v.toLocaleString()}/yr` : "—" },

  { label: "Insurance Group", key: "insuranceGroup", section: "Practicality", format: (v) => v ? `Group ${v}` : "—" },
  { label: "Kerb Weight", key: "kerbWeight", section: "Practicality", format: (v) => v ? `${v} kg` : "—" },
  { label: "Boot Capacity", key: "bootCapacity", section: "Practicality", format: (v) => v ? `${v}L` : "—" },

  { label: "Average Price", key: "averagePrice", section: "Value", format: (v) => `£${v.toLocaleString()}` },
  { label: "Price Range", key: "priceRange", section: "Value" },
  { label: "Value Score", key: "valueScore", section: "Value", isValue: true },

  { label: "Overall Rating", key: "overallRating", section: "Ratings", format: (v) => `${v.toFixed(1)}/10`, isRating: true },
  { label: "Performance", key: "performanceRating", section: "Ratings", format: (v) => v ? `${v.toFixed(1)}/10` : "—" },
  { label: "Reliability", key: "reliabilityRating", section: "Ratings", format: (v) => v ? `${v.toFixed(1)}/10` : "—" },
  { label: "Running Costs", key: "runningCostsRating", section: "Ratings", format: (v) => v ? `${v.toFixed(1)}/10` : "—" },
  { label: "Equipment", key: "equipmentRating", section: "Ratings", format: (v) => v ? `${v.toFixed(1)}/10` : "—" },
  { label: "Value Rating", key: "valueRating", section: "Ratings", format: (v) => v ? `${v.toFixed(1)}/10` : "—" },
];

function getCellValue(car: Car, key: string): any {
  if (key === "yearRange") {
    return car.yearEnd ? `${car.yearStart}–${car.yearEnd}` : `${car.yearStart}–Present`;
  }
  if (key === "priceRange") {
    const min = car.priceMin ? `£${car.priceMin.toLocaleString()}` : "—";
    const max = car.priceMax ? `£${car.priceMax.toLocaleString()}` : "—";
    return `${min} – ${max}`;
  }
  return (car as any)[key];
}

function isBestValue(values: any[], index: number, key: string): boolean {
  const numericHigherIsBetter = ["horsepower", "torque", "mpg", "topSpeed", "bootCapacity",
    "overallRating", "performanceRating", "reliabilityRating", "runningCostsRating", "equipmentRating", "valueRating"];
  const numericLowerIsBetter = ["acceleration", "co2Emissions", "averagePrice", "annualRoadTax",
    "estimatedFuelCost", "estimatedServiceCost", "insuranceGroup", "kerbWeight"];

  const nums = values.map(Number).filter((n) => !isNaN(n));
  if (nums.length < 2) return false;

  if (numericHigherIsBetter.includes(key)) {
    const max = Math.max(...nums);
    return Number(values[index]) === max;
  }
  if (numericLowerIsBetter.includes(key)) {
    const min = Math.min(...nums);
    return Number(values[index]) === min;
  }
  return false;
}

export default function Compare() {
  const { compareIds, removeFromCompare, clearCompare, addToCompare, canAddMore } = useCompare();

  const { data: allCars } = useQuery<Car[]>({
    queryKey: ["/api/cars"],
  });

  const { data: comparedCars, isLoading } = useQuery<Car[]>({
    queryKey: ["/api/cars/compare", { ids: compareIds.join(",") }],
    enabled: compareIds.length > 0,
  });

  const availableCars = allCars?.filter((c) => !compareIds.includes(c.id)) ?? [];
  const sections = [...new Set(specRows.map((r) => r.section).filter(Boolean))];

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-6 px-4">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6 flex-wrap">
          <Button variant="ghost" size="sm" className="gap-2" asChild data-testid="button-back-compare">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Browse Cars
            </Link>
          </Button>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <GitCompare className="h-6 w-6" />
            Compare Cars
          </h1>
          {compareIds.length > 0 && (
            <Button variant="outline" size="sm" onClick={clearCompare} className="ml-auto gap-1.5">
              <X className="h-3.5 w-3.5" />
              Clear All
            </Button>
          )}
        </div>

        {/* Empty State */}
        {compareIds.length === 0 && (
          <Card className="py-16 text-center">
            <CardContent className="space-y-4">
              <GitCompare className="h-12 w-12 mx-auto text-muted-foreground" />
              <h2 className="text-xl font-semibold">No cars selected</h2>
              <p className="text-muted-foreground max-w-sm mx-auto">
                Add up to 4 cars to compare specifications, running costs, reliability and value side-by-side.
              </p>
              <Button asChild>
                <Link href="/">Browse Cars</Link>
              </Button>
            </CardContent>
          </Card>
        )}

        {compareIds.length > 0 && (
          <Tabs defaultValue="specs">
            <TabsList className="mb-4">
              <TabsTrigger value="specs">Specifications</TabsTrigger>
              <TabsTrigger value="issues">Common Issues</TabsTrigger>
            </TabsList>

            {/* Car Header Row */}
            <div className="overflow-x-auto">
              <div className="min-w-[640px]">
                <div
                  className="grid gap-4 mb-4"
                  style={{ gridTemplateColumns: `180px repeat(${Math.max(compareIds.length, 1)}, 1fr)` }}
                >
                  <div className="flex flex-col gap-2 justify-end pb-2">
                    {canAddMore && (
                      <Card className="border-dashed">
                        <CardContent className="p-3">
                          <Select onValueChange={(id) => addToCompare(id)}>
                            <SelectTrigger className="text-xs" data-testid="select-add-car">
                              <Plus className="h-3.5 w-3.5 mr-1" />
                              <SelectValue placeholder="Add car…" />
                            </SelectTrigger>
                            <SelectContent>
                              {availableCars.map((car) => (
                                <SelectItem key={car.id} value={car.id}>
                                  {car.make} {car.model}
                                  {car.generation ? ` (${car.generation})` : ""}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </CardContent>
                      </Card>
                    )}
                  </div>

                  {isLoading
                    ? compareIds.map((_, i) => <Skeleton key={i} className="h-64 rounded-lg" />)
                    : comparedCars?.map((car) => (
                        <Card key={car.id} className="overflow-hidden">
                          <div className="aspect-video overflow-hidden bg-muted">
                            <img
                              src={car.imageUrl}
                              alt={`${car.make} ${car.model}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <CardContent className="p-3 space-y-2">
                            <div className="flex items-start justify-between gap-1">
                              <div className="min-w-0">
                                <p className="font-bold text-sm leading-tight truncate" data-testid={`text-compare-name-${car.id}`}>
                                  {car.make} {car.model}
                                </p>
                                {car.generation && (
                                  <p className="text-xs text-muted-foreground">{car.generation}</p>
                                )}
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 shrink-0"
                                onClick={() => removeFromCompare(car.id)}
                                data-testid={`button-remove-${car.id}`}
                              >
                                <X className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                            <RatingDisplay rating={car.overallRating} maxRating={10} size="sm" showNumeric />
                            <ValueBadge value={car.valueScore} />
                          </CardContent>
                        </Card>
                      ))}
                </div>

                {/* Specs Tab */}
                <TabsContent value="specs" className="mt-0">
                  {sections.map((section) => (
                    <Card key={section} className="mb-4">
                      <CardHeader className="pb-2 pt-4 px-4">
                        <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                          {section}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        {specRows
                          .filter((r) => r.section === section)
                          .map((row, idx, arr) => {
                            const values = comparedCars?.map((car) => getCellValue(car, row.key)) ?? [];
                            const rawVals = comparedCars?.map((car) => getCellValue(car, row.key)) ?? [];
                            const allSame = rawVals.every((v) => String(v) === String(rawVals[0]));

                            return (
                              <div key={row.key}>
                                {idx > 0 && <Separator />}
                                <div
                                  className="grid gap-4 px-4 py-3"
                                  style={{ gridTemplateColumns: `180px repeat(${Math.max(compareIds.length, 1)}, 1fr)` }}
                                >
                                  <span className="text-sm text-muted-foreground self-center">{row.label}</span>
                                  {(comparedCars ?? []).map((car, ci) => {
                                    const raw = getCellValue(car, row.key);
                                    const display = row.format ? row.format(raw) : (raw != null ? String(raw) : "—");
                                    const best = !allSame && isBestValue(rawVals, ci, row.key);

                                    return (
                                      <div
                                        key={car.id}
                                        className={`text-sm self-center ${!allSame && best ? "font-semibold text-chart-2" : ""}`}
                                        data-testid={`cell-${row.key}-${car.id}`}
                                      >
                                        {row.isValue ? (
                                          <ValueBadge value={String(raw)} />
                                        ) : display}
                                      </div>
                                    );
                                  })}
                                  {/* Fill empty columns if fewer cars than max */}
                                  {Array.from({ length: Math.max(0, compareIds.length - (comparedCars?.length ?? 0)) }).map((_, i) => (
                                    <div key={`empty-${i}`} />
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>

                {/* Common Issues Tab */}
                <TabsContent value="issues" className="mt-0">
                  <div
                    className="grid gap-4"
                    style={{ gridTemplateColumns: `repeat(${Math.max(compareIds.length, 1)}, 1fr)` }}
                  >
                    {isLoading
                      ? compareIds.map((_, i) => <Skeleton key={i} className="h-64" />)
                      : comparedCars?.map((car) => (
                          <Card key={car.id}>
                            <CardHeader className="pb-2">
                              <CardTitle className="text-sm">{car.make} {car.model}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                              {(!car.commonIssues || car.commonIssues.length === 0) ? (
                                <p className="text-sm text-muted-foreground">No known issues recorded.</p>
                              ) : (
                                car.commonIssues.map((issue, i) => (
                                  <div key={i} className="text-sm space-y-1 p-3 rounded-md bg-muted/50">
                                    <div className="flex items-center gap-2">
                                      <span
                                        className={`text-xs font-semibold px-1.5 py-0.5 rounded ${
                                          issue.severity === "Critical" ? "bg-chart-4 text-white" :
                                          issue.severity === "High" ? "bg-orange-500 text-white" :
                                          issue.severity === "Medium" ? "bg-chart-3 text-white" :
                                          "bg-chart-2 text-white"
                                        }`}
                                      >
                                        {issue.severity}
                                      </span>
                                      <span className="font-medium">{issue.title}</span>
                                    </div>
                                    <p className="text-muted-foreground text-xs">{issue.description}</p>
                                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                                      <span>Cost: {issue.repairCost}</span>
                                      <span>At: {issue.typicalMileage}</span>
                                      <span>Frequency: {issue.frequency}</span>
                                    </div>
                                  </div>
                                ))
                              )}
                            </CardContent>
                          </Card>
                        ))}
                  </div>
                </TabsContent>
              </div>
            </div>
          </Tabs>
        )}
      </div>
    </div>
  );
}

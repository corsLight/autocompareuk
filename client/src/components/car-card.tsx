import { Link } from "wouter";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ValueBadge } from "./value-badge";
import { RatingDisplay } from "./rating-display";
import { Fuel, Zap, Calendar, Gauge, GitCompare } from "lucide-react";
import { useCompare } from "@/contexts/compare-context";
import type { Car } from "@shared/schema";

type CarCardProps = {
  car: Car;
  viewMode?: "grid" | "list";
};

export function CarCard({ car, viewMode = "grid" }: CarCardProps) {
  const { addToCompare, removeFromCompare, isInCompare, canAddMore } = useCompare();
  const comparing = isInCompare(car.id);

  const yearRange = car.yearEnd
    ? `${car.yearStart}–${car.yearEnd}`
    : `${car.yearStart}–Present`;

  const handleCompare = () => {
    if (comparing) {
      removeFromCompare(car.id);
    } else {
      addToCompare(car.id, `${car.make} ${car.model}`);
    }
  };

  if (viewMode === "list") {
    return (
      <Card className="overflow-hidden hover-elevate group" data-testid={`card-car-${car.id}`}>
        <div className="flex gap-0">
          <div className="relative w-48 shrink-0 overflow-hidden bg-muted">
            <img
              src={car.imageUrl}
              alt={`${car.make} ${car.model}`}
              className="w-full h-full object-cover transition-transform group-hover:scale-105"
            />
          </div>
          <div className="flex flex-1 flex-col p-4">
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div>
                <h3 className="font-bold text-lg leading-tight" data-testid={`text-car-name-${car.id}`}>
                  {car.make} {car.model}
                  {car.generation && <span className="text-muted-foreground font-normal text-sm ml-2">({car.generation})</span>}
                </h3>
                <p className="text-sm text-muted-foreground">{car.engineType}</p>
              </div>
              <ValueBadge value={car.valueScore} />
            </div>
            <RatingDisplay rating={car.overallRating} maxRating={10} size="sm" className="mt-2" />
            <div className="grid grid-cols-4 gap-3 mt-3">
              <div className="flex items-center gap-1.5 text-sm">
                <Zap className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="font-medium">{car.horsepower} HP</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm">
                <Fuel className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="font-medium">{car.mpg ? `${car.mpg} MPG` : "—"}</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm">
                <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="font-medium">{yearRange}</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm">
                <Gauge className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="font-medium" data-testid={`text-price-${car.id}`}>£{car.averagePrice.toLocaleString()}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              <Badge variant="secondary" className="text-xs">{car.fuelType}</Badge>
              <Badge variant="secondary" className="text-xs">{car.bodyType}</Badge>
              <Badge variant="secondary" className="text-xs">{car.drivetrain}</Badge>
              <div className="ml-auto flex gap-2">
                <Button
                  variant={comparing ? "secondary" : "outline"}
                  size="sm"
                  onClick={handleCompare}
                  disabled={!comparing && !canAddMore}
                  className="gap-1.5"
                  data-testid={`button-compare-${car.id}`}
                >
                  <GitCompare className="h-3.5 w-3.5" />
                  {comparing ? "Remove" : "Compare"}
                </Button>
                <Button variant="default" size="sm" asChild data-testid={`button-view-details-${car.id}`}>
                  <Link href={`/car/${car.id}`}>View Details</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden hover-elevate group flex flex-col" data-testid={`card-car-${car.id}`}>
      <div className="relative aspect-video overflow-hidden bg-muted">
        <img
          src={car.imageUrl}
          alt={`${car.make} ${car.model}`}
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute top-3 right-3">
          <ValueBadge value={car.valueScore} />
        </div>
      </div>

      <CardContent className="p-4 space-y-3 flex-1">
        <div>
          <h3 className="font-bold text-lg leading-tight" data-testid={`text-car-name-${car.id}`}>
            {car.make} {car.model}
          </h3>
          {car.generation && (
            <p className="text-xs text-muted-foreground font-medium mt-0.5">{car.generation}</p>
          )}
          <p className="text-sm text-muted-foreground">{car.engineType}</p>
        </div>

        <RatingDisplay rating={car.overallRating} maxRating={10} size="sm" />

        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="flex items-center gap-2 text-sm">
            <Zap className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="font-medium">{car.horsepower} HP</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Fuel className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="font-medium">{car.mpg ? `${car.mpg} MPG` : "—"}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="font-medium">{yearRange}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Gauge className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="font-medium" data-testid={`text-price-${car.id}`}>£{car.averagePrice.toLocaleString()}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          <Badge variant="secondary" className="text-xs">{car.fuelType}</Badge>
          <Badge variant="secondary" className="text-xs">{car.bodyType}</Badge>
          <Badge variant="secondary" className="text-xs">{car.drivetrain}</Badge>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button variant="default" size="sm" className="flex-1" asChild data-testid={`button-view-details-${car.id}`}>
          <Link href={`/car/${car.id}`}>View Details</Link>
        </Button>
        <Button
          variant={comparing ? "secondary" : "outline"}
          size="icon"
          onClick={handleCompare}
          disabled={!comparing && !canAddMore}
          title={comparing ? "Remove from comparison" : "Add to comparison"}
          data-testid={`button-compare-${car.id}`}
        >
          <GitCompare className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}

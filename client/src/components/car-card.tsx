import { Link } from "wouter";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ValueBadge } from "./value-badge";
import { RatingDisplay } from "./rating-display";
import { Fuel, Zap, Calendar, Gauge } from "lucide-react";
import type { Car } from "@shared/schema";

type CarCardProps = {
  car: Car;
  onCompare?: (carId: string) => void;
  isComparing?: boolean;
};

export function CarCard({ car, onCompare, isComparing }: CarCardProps) {
  const yearRange = car.yearEnd 
    ? `${car.yearStart}-${car.yearEnd}` 
    : `${car.yearStart}-Present`;

  return (
    <Card className="overflow-hidden hover-elevate group" data-testid={`card-car-${car.id}`}>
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

      <CardContent className="p-4 space-y-3">
        <div>
          <h3 className="font-bold text-lg leading-tight" data-testid={`text-car-name-${car.id}`}>
            {car.make} {car.model}
          </h3>
          <p className="text-sm text-muted-foreground">{car.engineType}</p>
        </div>

        <RatingDisplay rating={car.overallRating} maxRating={10} size="sm" />

        <div className="grid grid-cols-2 gap-2 pt-2">
          <div className="flex items-center gap-2 text-sm">
            <Zap className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium" data-testid={`text-horsepower-${car.id}`}>{car.horsepower} HP</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Fuel className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{car.mpg ? `${car.mpg} MPG` : "N/A"}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{yearRange}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Gauge className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium" data-testid={`text-price-${car.id}`}>£{car.averagePrice.toLocaleString()}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 pt-2">
          <Badge variant="secondary" className="text-xs">{car.fuelType}</Badge>
          <Badge variant="secondary" className="text-xs">{car.bodyType}</Badge>
          <Badge variant="secondary" className="text-xs">{car.drivetrain}</Badge>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex gap-2">
        <Link href={`/car/${car.id}`} className="flex-1">
          <Button variant="default" className="w-full" size="sm" data-testid={`button-view-details-${car.id}`}>
            View Details
          </Button>
        </Link>
        {onCompare && (
          <Button
            variant={isComparing ? "secondary" : "outline"}
            size="sm"
            onClick={() => onCompare(car.id)}
            data-testid={`button-compare-${car.id}`}
          >
            {isComparing ? "Added" : "Compare"}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

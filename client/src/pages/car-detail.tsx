import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { ArrowLeft, Zap, Fuel, Calendar, Gauge, Wind, Cog, TrendingUp, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ValueBadge } from "@/components/value-badge";
import { RatingDisplay } from "@/components/rating-display";
import { Skeleton } from "@/components/ui/skeleton";
import type { Car } from "@shared/schema";

export default function CarDetail() {
  const [, params] = useRoute("/car/:id");
  const carId = params?.id;

  const { data: car, isLoading } = useQuery<Car>({
    queryKey: [`/api/cars/${carId}`],
    enabled: !!carId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container py-6 px-4">
          <Skeleton className="h-8 w-32 mb-6" />
          <div className="grid lg:grid-cols-2 gap-6">
            <Skeleton className="h-96" />
            <Skeleton className="h-96" />
          </div>
        </div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Car not found</h1>
          <Link href="/">
            <Button>Back to Browse</Button>
          </Link>
        </div>
      </div>
    );
  }

  const yearRange = car.yearEnd 
    ? `${car.yearStart}-${car.yearEnd}` 
    : `${car.yearStart}-Present`;

  const specs = [
    { label: "Engine", value: car.engineType, icon: Cog },
    { label: "Horsepower", value: `${car.horsepower} HP`, icon: Zap },
    { label: "Torque", value: `${car.torque} Nm`, icon: TrendingUp },
    { label: "Fuel Type", value: car.fuelType, icon: Fuel },
    { label: "MPG (Combined)", value: car.mpg ? `${car.mpg} MPG` : "N/A", icon: Gauge },
    { label: "Drivetrain", value: car.drivetrain, icon: Wind },
    { label: "Transmission", value: car.transmission, icon: Cog },
    { label: "0-60 mph", value: car.acceleration ? `${car.acceleration}s` : "N/A", icon: Zap },
    { label: "Top Speed", value: car.topSpeed ? `${car.topSpeed} mph` : "N/A", icon: Wind },
    { label: "Body Type", value: car.bodyType, icon: Cog },
    { label: "Production Years", value: yearRange, icon: Calendar },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-6 px-4">
        {/* Back Button */}
        <Link href="/">
          <Button variant="ghost" className="mb-6 gap-2" data-testid="button-back">
            <ArrowLeft className="h-4 w-4" />
            Back to Browse
          </Button>
        </Link>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-4xl font-bold mb-2" data-testid="text-car-title">
                {car.make} {car.model}
              </h1>
              <p className="text-lg text-muted-foreground">{car.engineType}</p>
            </div>
            <ValueBadge value={car.valueScore} className="text-lg px-4 py-2" />
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Image */}
          <Card className="overflow-hidden">
            <img 
              src={car.imageUrl} 
              alt={`${car.make} ${car.model}`}
              className="w-full aspect-video object-cover"
            />
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Overall Rating</span>
                <RatingDisplay rating={car.overallRating} maxRating={10} size="md" />
              </div>
              <Separator />
              
              {car.performanceRating && (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Performance</span>
                    <RatingDisplay rating={car.performanceRating} maxRating={10} size="sm" showNumeric={false} />
                  </div>
                  <Separator />
                </>
              )}
              
              {car.reliabilityRating && (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Reliability</span>
                    <RatingDisplay rating={car.reliabilityRating} maxRating={10} size="sm" showNumeric={false} />
                  </div>
                  <Separator />
                </>
              )}

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Average Market Price</span>
                <span className="text-2xl font-bold" data-testid="text-detail-price">
                  £{car.averagePrice.toLocaleString()}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <Badge>{car.fuelType}</Badge>
                <Badge>{car.bodyType}</Badge>
                <Badge>{car.drivetrain}</Badge>
                <Badge>{car.transmission}</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Specifications */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Technical Specifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {specs.map((spec, index) => {
                const Icon = spec.icon;
                return (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-md bg-muted/50">
                    <Icon className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">{spec.label}</p>
                      <p className="font-semibold">{spec.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Description */}
        {car.description && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>About this Car</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{car.description}</p>
            </CardContent>
          </Card>
        )}

        {/* Reviews Section - Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Reviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">
                User reviews coming soon. Check back later for detailed owner experiences and expert opinions.
              </p>
              <Button variant="outline" disabled>
                Write a Review
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex gap-4 mt-6 justify-center">
          <Link href={`/compare?ids=${car.id}`}>
            <Button size="lg" data-testid="button-compare-car">
              Compare This Car
            </Button>
          </Link>
          <Button variant="outline" size="lg" asChild>
            <a 
              href={`https://www.autotrader.co.uk/car-search?make=${encodeURIComponent(car.make)}&model=${encodeURIComponent(car.model)}`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-autotrader"
            >
              Find on AutoTrader
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}

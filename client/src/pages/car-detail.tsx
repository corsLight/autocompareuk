import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import {
  ArrowLeft, Zap, Fuel, Calendar, Gauge, Wind, Cog, TrendingUp,
  ExternalLink, GitCompare, ShieldCheck, Wrench, Wallet, AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { ValueBadge } from "@/components/value-badge";
import { RatingDisplay } from "@/components/rating-display";
import { Skeleton } from "@/components/ui/skeleton";
import { useCompare } from "@/contexts/compare-context";
import type { Car, CommonIssue } from "@shared/schema";

const SEVERITY_CONFIG = {
  Critical: { className: "bg-chart-4 text-white", label: "Critical" },
  High:     { className: "bg-orange-500 text-white", label: "High" },
  Medium:   { className: "bg-chart-3 text-white", label: "Medium" },
  Low:      { className: "bg-chart-2 text-white", label: "Low" },
} as const;

const FREQ_CONFIG = {
  Common:     "text-chart-4",
  Occasional: "text-chart-3",
  Rare:       "text-muted-foreground",
} as const;

type RatingEntry = { label: string; key: keyof Car; weight: string };

const ratingCategories: RatingEntry[] = [
  { label: "Performance",   key: "performanceRating",   weight: "30%" },
  { label: "Reliability",   key: "reliabilityRating",   weight: "30%" },
  { label: "Running Costs", key: "runningCostsRating",  weight: "15%" },
  { label: "Equipment",     key: "equipmentRating",     weight: "10%" },
  { label: "Value",         key: "valueRating",         weight: "15%" },
];

export default function CarDetail() {
  const [, params] = useRoute("/car/:id");
  const carId = params?.id;
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();

  const { data: car, isLoading } = useQuery<Car>({
    queryKey: [`/api/cars/${carId}`],
    enabled: !!carId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container py-6 px-4 space-y-6">
          <Skeleton className="h-8 w-32" />
          <div className="grid lg:grid-cols-2 gap-6">
            <Skeleton className="h-72" />
            <Skeleton className="h-72" />
          </div>
          <Skeleton className="h-64" />
        </div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Car not found</h1>
          <Button asChild><Link href="/">Back to Browse</Link></Button>
        </div>
      </div>
    );
  }

  const yearRange = car.yearEnd ? `${car.yearStart}–${car.yearEnd}` : `${car.yearStart}–Present`;
  const comparing = isInCompare(car.id);

  const specGroups = [
    {
      title: "Engine & Performance",
      icon: Zap,
      specs: [
        { label: "Engine",       value: car.engineType },
        { label: "Engine Size",  value: car.engineSize ? `${car.engineSize}L` : null },
        { label: "Power",        value: `${car.horsepower} HP` },
        { label: "Torque",       value: `${car.torque} Nm` },
        { label: "0–60 mph",     value: car.acceleration ? `${car.acceleration}s` : null },
        { label: "Top Speed",    value: car.topSpeed ? `${car.topSpeed} mph` : null },
        { label: "Drivetrain",   value: car.drivetrain },
        { label: "Transmission", value: car.transmission },
      ],
    },
    {
      title: "Efficiency",
      icon: Fuel,
      specs: [
        { label: "Fuel Type",    value: car.fuelType },
        { label: "MPG Combined", value: car.mpg ? `${car.mpg} MPG` : null },
        { label: "CO₂ Emissions",value: car.co2Emissions ? `${car.co2Emissions} g/km` : null },
      ],
    },
    {
      title: "Practicality",
      icon: Cog,
      specs: [
        { label: "Body Type",       value: car.bodyType },
        { label: "Boot Capacity",   value: car.bootCapacity ? `${car.bootCapacity}L` : null },
        { label: "Kerb Weight",     value: car.kerbWeight ? `${car.kerbWeight} kg` : null },
        { label: "Insurance Group", value: car.insuranceGroup ? `Group ${car.insuranceGroup}` : null },
      ],
    },
  ];

  const issues: CommonIssue[] = car.commonIssues ?? [];

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-6 px-4">

        {/* Back + actions */}
        <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
          <Button variant="ghost" size="sm" className="gap-2" asChild data-testid="button-back">
            <Link href="/"><ArrowLeft className="h-4 w-4" />Back to Browse</Link>
          </Button>
          <div className="flex gap-2">
            <Button
              variant={comparing ? "secondary" : "outline"}
              size="sm"
              className="gap-2"
              onClick={() => comparing ? removeFromCompare(car.id) : addToCompare(car.id, `${car.make} ${car.model}`)}
              data-testid="button-compare-car"
            >
              <GitCompare className="h-4 w-4" />
              {comparing ? "Remove from Compare" : "Add to Compare"}
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a
                href={`https://www.autotrader.co.uk/car-search?make=${encodeURIComponent(car.make)}&model=${encodeURIComponent(car.model)}`}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-autotrader"
              >
                Find on AutoTrader
                <ExternalLink className="ml-2 h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </div>

        {/* Title */}
        <div className="mb-6">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-4xl font-bold" data-testid="text-car-title">{car.make} {car.model}</h1>
              {car.generation && (
                <p className="text-muted-foreground mt-1 font-medium">{car.generation}{car.trim ? ` · ${car.trim}` : ""}</p>
              )}
              <p className="text-muted-foreground text-sm mt-0.5">{car.engineType} · {yearRange}</p>
            </div>
            <ValueBadge value={car.valueScore} />
          </div>
        </div>

        {/* Top grid: image + overview */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <Card className="overflow-hidden">
            <img
              src={car.imageUrl}
              alt={`${car.make} ${car.model}`}
              className="w-full aspect-video object-cover"
            />
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* Overall */}
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">Overall Rating</span>
                <RatingDisplay rating={car.overallRating} maxRating={10} size="md" showNumeric />
              </div>
              <Separator />

              {/* Category ratings */}
              {ratingCategories.map(({ label, key, weight }) => {
                const val = car[key] as number | null;
                if (!val) return null;
                return (
                  <div key={key} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{label} <span className="text-xs">({weight})</span></span>
                      <span className="font-semibold">{val.toFixed(1)}</span>
                    </div>
                    <Progress value={val * 10} className="h-1.5" />
                  </div>
                );
              })}

              <Separator />

              {/* Pricing */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-sm">Average UK Price</span>
                  <span className="text-2xl font-bold" data-testid="text-detail-price">£{car.averagePrice.toLocaleString()}</span>
                </div>
                {(car.priceMin || car.priceMax) && (
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Price range</span>
                    <span>
                      {car.priceMin ? `£${car.priceMin.toLocaleString()}` : "—"} –{" "}
                      {car.priceMax ? `£${car.priceMax.toLocaleString()}` : "—"}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                <Badge variant="secondary">{car.fuelType}</Badge>
                <Badge variant="secondary">{car.bodyType}</Badge>
                <Badge variant="secondary">{car.drivetrain}</Badge>
                <Badge variant="secondary">{car.transmission}</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Spec Groups */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {specGroups.map(({ title, icon: Icon, specs }) => (
            <Card key={title}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  {title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {specs.filter((s) => s.value).map((spec) => (
                  <div key={spec.label} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{spec.label}</span>
                    <span className="font-medium text-right">{spec.value}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Ownership Costs */}
        {(car.annualRoadTax || car.estimatedFuelCost || car.estimatedServiceCost || car.insuranceGroup) && (
          <Card className="mb-6">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Wallet className="h-5 w-5 text-muted-foreground" />
                Estimated Annual Ownership Costs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                {car.annualRoadTax != null && (
                  <div className="p-4 rounded-md bg-muted/50 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Road Tax (VED)</p>
                    <p className="text-xl font-bold">£{car.annualRoadTax}</p>
                    <p className="text-xs text-muted-foreground">per year</p>
                  </div>
                )}
                {car.estimatedFuelCost != null && (
                  <div className="p-4 rounded-md bg-muted/50 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Est. Fuel Cost</p>
                    <p className="text-xl font-bold">£{car.estimatedFuelCost.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">per year</p>
                  </div>
                )}
                {car.estimatedServiceCost != null && (
                  <div className="p-4 rounded-md bg-muted/50 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Est. Servicing</p>
                    <p className="text-xl font-bold">£{car.estimatedServiceCost}</p>
                    <p className="text-xs text-muted-foreground">per year</p>
                  </div>
                )}
                {car.insuranceGroup != null && (
                  <div className="p-4 rounded-md bg-muted/50 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Insurance Group</p>
                    <p className="text-xl font-bold">Group {car.insuranceGroup}</p>
                    <p className="text-xs text-muted-foreground">out of 50</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Common Issues */}
        {issues.length > 0 && (
          <Card className="mb-6">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-muted-foreground" />
                Known Issues & Reliability
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {issues.map((issue, i) => {
                const sev = SEVERITY_CONFIG[issue.severity] ?? SEVERITY_CONFIG.Low;
                const freq = FREQ_CONFIG[issue.frequency] ?? FREQ_CONFIG.Occasional;
                return (
                  <div key={i} className="p-4 rounded-md bg-muted/50 space-y-2" data-testid={`issue-${i}`}>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded ${sev.className}`}>
                        {sev.label}
                      </span>
                      <span className="font-semibold text-sm">{issue.title}</span>
                      <span className={`text-xs ml-auto ${freq}`}>{issue.frequency}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{issue.description}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span><strong>Est. repair:</strong> {issue.repairCost}</span>
                      <span><strong>Typically at:</strong> {issue.typicalMileage}</span>
                    </div>
                    <p className="text-xs text-muted-foreground italic">{issue.recommendation}</p>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        )}

        {/* Description */}
        {car.description && (
          <Card className="mb-6">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-muted-foreground" />
                About this Car
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{car.description}</p>
            </CardContent>
          </Card>
        )}

      </div>
    </div>
  );
}

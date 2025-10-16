import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertCircle, TrendingUp, TrendingDown } from "lucide-react";

type ValueBadgeProps = {
  value: string;
  className?: string;
};

export function ValueBadge({ value, className }: ValueBadgeProps) {
  const config = {
    "Good Value": {
      variant: "default" as const,
      className: "bg-chart-2 text-white border-chart-2",
      Icon: CheckCircle2,
    },
    "Bargain": {
      variant: "default" as const,
      className: "bg-chart-2 text-white border-chart-2",
      Icon: TrendingUp,
    },
    "Fair Value": {
      variant: "default" as const,
      className: "bg-chart-3 text-white border-chart-3",
      Icon: AlertCircle,
    },
    "Overpriced": {
      variant: "default" as const,
      className: "bg-chart-4 text-white border-chart-4",
      Icon: TrendingDown,
    },
  };

  const { className: badgeClass, Icon } = config[value as keyof typeof config] || config["Fair Value"];

  return (
    <Badge className={`gap-1 ${badgeClass} ${className || ""}`} data-testid={`badge-value-${value.toLowerCase().replace(' ', '-')}`}>
      <Icon className="h-3 w-3" />
      {value}
    </Badge>
  );
}

import { Star } from "lucide-react";

type RatingDisplayProps = {
  rating: number;
  maxRating?: number;
  showNumeric?: boolean;
  size?: "sm" | "md" | "lg";
};

export function RatingDisplay({ 
  rating, 
  maxRating = 10, 
  showNumeric = true,
  size = "md" 
}: RatingDisplayProps) {
  const stars = 5;
  const normalizedRating = (rating / maxRating) * stars;
  const fullStars = Math.floor(normalizedRating);
  const hasHalfStar = normalizedRating % 1 >= 0.5;

  const sizeClasses = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  const iconSize = sizeClasses[size];

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: stars }).map((_, index) => {
          const isFull = index < fullStars;
          const isHalf = index === fullStars && hasHalfStar;

          return (
            <div key={index} className="relative">
              <Star className={`${iconSize} text-muted-foreground`} />
              {(isFull || isHalf) && (
                <Star
                  className={`${iconSize} text-chart-3 absolute top-0 left-0`}
                  fill="currentColor"
                  style={isHalf ? { clipPath: "inset(0 50% 0 0)" } : undefined}
                />
              )}
            </div>
          );
        })}
      </div>
      {showNumeric && (
        <span className="text-sm font-semibold" data-testid="text-rating">
          {rating.toFixed(1)}/{maxRating}
        </span>
      )}
    </div>
  );
}

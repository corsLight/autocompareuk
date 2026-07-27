import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import type { Car } from "@shared/schema";

type SearchBarProps = {
  value: string;
  onChange: (val: string) => void;
  onSearch: (val: string) => void;
  placeholder?: string;
};

export function SearchBar({ value, onChange, onSearch, placeholder }: SearchBarProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const { data: allCars } = useQuery<Car[]>({
    queryKey: ["/api/cars"],
  });

  const suggestions = value.trim().length >= 2 && allCars
    ? (() => {
        const q = value.toLowerCase();
        const seen = new Set<string>();
        const results: { label: string; type: "make" | "model"; id?: string }[] = [];

        allCars.forEach((car) => {
          const makeKey = car.make;
          const modelKey = `${car.make} ${car.model}`;

          if (car.make.toLowerCase().includes(q) && !seen.has(makeKey)) {
            seen.add(makeKey);
            results.push({ label: car.make, type: "make" });
          }
          if (modelKey.toLowerCase().includes(q) && !seen.has(modelKey)) {
            seen.add(modelKey);
            results.push({ label: `${car.make} ${car.model}`, type: "model", id: car.id });
          }
        });

        return results.slice(0, 8);
      })()
    : [];

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSelect = (label: string) => {
    onChange(label);
    onSearch(label);
    setOpen(false);
  };

  const handleClear = () => {
    onChange("");
    onSearch("");
  };

  return (
    <div ref={containerRef} className="relative flex-1">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
      <Input
        type="search"
        placeholder={placeholder ?? "Search by make or model (e.g. BMW 3 Series)"}
        className="pl-10 pr-10"
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setOpen(true);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") { onSearch(value); setOpen(false); }
          if (e.key === "Escape") setOpen(false);
        }}
        onFocus={() => value.trim().length >= 2 && setOpen(true)}
        data-testid="input-search"
      />
      {value && (
        <button
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          onClick={handleClear}
          tabIndex={-1}
        >
          <X className="h-4 w-4" />
        </button>
      )}

      {open && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 z-50 bg-popover border border-border rounded-md shadow-md overflow-hidden">
          {suggestions.map((s, i) => (
            <button
              key={i}
              className="w-full text-left px-4 py-2.5 text-sm hover-elevate flex items-center gap-3 border-b border-border last:border-0"
              onMouseDown={(e) => { e.preventDefault(); handleSelect(s.label); }}
            >
              <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${
                s.type === "make"
                  ? "bg-primary/10 text-primary"
                  : "bg-muted text-muted-foreground"
              }`}>
                {s.type === "make" ? "Make" : "Model"}
              </span>
              <span>{s.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

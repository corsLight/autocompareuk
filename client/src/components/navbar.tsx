import { Link, useLocation } from "wouter";
import { Car, LayoutGrid, GitCompare, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "./theme-toggle";
import { useCompare } from "@/contexts/compare-context";

export function Navbar() {
  const [location] = useLocation();
  const { compareIds } = useCompare();

  const navItems = [
    { path: "/", label: "Browse Cars", icon: LayoutGrid },
    { path: "/admin", label: "Admin", icon: Settings },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center gap-4 px-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-xl hover-elevate active-elevate-2 rounded-md px-3 py-2 -ml-3"
          data-testid="link-home"
        >
          <Car className="h-6 w-6 text-primary" />
          <span>UK Car Index</span>
        </Link>

        <nav className="flex items-center gap-1 ml-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.path;
            return (
              <Button
                key={item.path}
                variant={isActive ? "secondary" : "ghost"}
                size="sm"
                className="gap-2"
                asChild
                data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <Link href={item.path}>
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              </Button>
            );
          })}

          {/* Compare button with count badge */}
          <Button
            variant={location === "/compare" ? "secondary" : "ghost"}
            size="sm"
            className="gap-2 relative"
            asChild
            data-testid="link-compare"
          >
            <Link href="/compare">
              <GitCompare className="h-4 w-4" />
              <span className="hidden sm:inline">Compare</span>
              {compareIds.length > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-primary text-primary-foreground">
                  {compareIds.length}
                </Badge>
              )}
            </Link>
          </Button>

          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

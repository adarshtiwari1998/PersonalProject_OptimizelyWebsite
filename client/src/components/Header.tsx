import { Link, useLocation } from "wouter";
import { ThemeToggle } from "./ThemeToggle";
import { BookOpen, LayoutDashboard, Blocks } from "lucide-react";
import { Button } from "./ui/button";

export function Header() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Blog", icon: BookOpen },
    { path: "/dashboard", label: "CMP Dashboard", icon: LayoutDashboard },
    { path: "/cms", label: "CMS Demo", icon: Blocks },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-2 py-1 transition-all">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">O</span>
            </div>
            <span className="font-semibold text-foreground">Optimizely + Lit</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link key={path} href={path}>
                <Button
                  variant={location === path ? "secondary" : "ghost"}
                  size="sm"
                  className="gap-2"
                  data-testid={`link-nav-${label.toLowerCase().replace(' ', '-')}`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Button>
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

import { Link } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "../store/cartStore";
import { Button } from "./ui/button";

export function Header() {
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="font-display text-3xl font-light tracking-wide">
              SOMA
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/collection"
              className="text-sm font-light tracking-wide hover:text-emerald transition-colors"
            >
              Collection
            </Link>
            <Link
              to="/"
              hash="#rituals"
              className="text-sm font-light tracking-wide hover:text-emerald transition-colors"
            >
              Rituals
            </Link>
            <Link
              to="/"
              hash="#philosophy"
              className="text-sm font-light tracking-wide hover:text-emerald transition-colors"
            >
              Philosophy
            </Link>
          </nav>

          {/* Cart */}
          <Link to="/cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-emerald text-[10px] font-medium text-white flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

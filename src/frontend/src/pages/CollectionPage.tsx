import { useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { Button } from "../components/ui/button";
import { useGetAllProducts } from "../hooks/useQueries";

type FilterType = "all" | "daily" | "recovery" | "energy" | "gut";

const FILTER_MAP: Record<FilterType, string[]> = {
  all: ["1", "2", "3", "4"],
  daily: ["1"],
  recovery: ["2"],
  energy: ["3"],
  gut: ["4"],
};

export function CollectionPage() {
  const { data: products = [], isLoading } = useGetAllProducts();
  const [filter, setFilter] = useState<FilterType>("all");

  const filteredProducts = products.filter((p) =>
    FILTER_MAP[filter].includes(p.id.toString()),
  );

  const filters: { value: FilterType; label: string }[] = [
    { value: "all", label: "All Rituals" },
    { value: "daily", label: "Daily Dose" },
    { value: "recovery", label: "Revive-X" },
    { value: "energy", label: "Energy Ritual" },
    { value: "gut", label: "Bio Balance" },
  ];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-display text-6xl md:text-7xl font-light mb-6">
            The Collection
          </h1>
          <p className="text-xl font-light text-muted-foreground max-w-2xl mx-auto">
            Four rituals engineered for modern performance. Choose your
            intention.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {filters.map((f) => (
            <Button
              key={f.value}
              variant={filter === f.value ? "default" : "outline"}
              onClick={() => setFilter(f.value)}
              className={
                filter === f.value
                  ? "bg-emerald hover:bg-emerald/90 text-white"
                  : "border-border hover:border-emerald"
              }
            >
              {f.label}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {["sk1", "sk2", "sk3", "sk4"].map((sk) => (
              <div key={sk} className="aspect-[3/4] bg-muted animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id.toString()} product={product} />
            ))}
          </div>
        )}

        {filteredProducts.length === 0 && !isLoading && (
          <div className="text-center py-16">
            <p className="text-xl font-light text-muted-foreground">
              No products found.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

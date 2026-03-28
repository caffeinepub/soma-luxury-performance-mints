import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import type { Product } from "../backend.d";
import { useCartStore } from "../store/cartStore";
import { Button } from "./ui/button";

const PRODUCT_IMAGES: Record<string, string> = {
  "1": "/assets/uploads/Gemini_Generated_Image_sf9e0csf9e0csf9e-4.png",
  "2": "/assets/uploads/Gemini_Generated_Image_10qq4v10qq4v10qq-2.png",
  "3": "/assets/uploads/Gemini_Generated_Image_hgi9xuhgi9xuhgi9-1.png",
  "4": "/assets/uploads/Gemini_Generated_Image_ja6sw3ja6sw3ja6s-5.png",
};

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const imageSrc = PRODUCT_IMAGES[product.id.toString()] || PRODUCT_IMAGES["1"];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <Link
      to="/product/$productId"
      params={{ productId: product.id.toString() }}
    >
      <div className="group relative bg-card rounded-none border border-border overflow-hidden hover:shadow-lift transition-all duration-500 hover:-translate-y-2">
        {/* Product Image */}
        <div className="aspect-square bg-background/50 overflow-hidden">
          <img
            src={imageSrc}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        </div>

        {/* Product Info */}
        <div className="p-6 space-y-3">
          <h3 className="font-display text-2xl">{product.name}</h3>
          <p className="text-sm text-muted-foreground font-light">
            {product.description}
          </p>

          <div className="flex items-center justify-between pt-4">
            <p className="font-display text-xl">
              ₹{product.priceInr.toString()}
            </p>
            <Button
              onClick={handleAddToCart}
              size="sm"
              className="bg-emerald hover:bg-emerald/90 text-white"
            >
              Add to Cart
            </Button>
          </div>
        </div>

        {/* Hover Glow Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-t from-emerald/5 to-transparent" />
        </div>
      </div>
    </Link>
  );
}

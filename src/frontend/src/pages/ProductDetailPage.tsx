import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Check, Package } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ProductCard } from "../components/ProductCard";
import { Button } from "../components/ui/button";
import { Separator } from "../components/ui/separator";
import { useGetProductById, useGetStock } from "../hooks/useQueries";
import { useGetAllProducts } from "../hooks/useQueries";
import { useCartStore } from "../store/cartStore";

const PRODUCT_IMAGES: Record<string, string> = {
  "1": "/assets/uploads/Gemini_Generated_Image_sf9e0csf9e0csf9e-4.png",
  "2": "/assets/uploads/Gemini_Generated_Image_10qq4v10qq4v10qq-2.png",
  "3": "/assets/uploads/Gemini_Generated_Image_hgi9xuhgi9xuhgi9-1.png",
  "4": "/assets/uploads/Gemini_Generated_Image_ja6sw3ja6sw3ja6s-5.png",
};

export function ProductDetailPage() {
  const { productId } = useParams({ strict: false }) as { productId: string };
  const { data: product, isLoading } = useGetProductById(BigInt(productId));
  const { data: stock } = useGetStock(BigInt(productId));
  const { data: allProducts = [] } = useGetAllProducts();
  const addItem = useCartStore((state) => state.addItem);
  const [quantity, setQuantity] = useState(1);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 pb-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="font-light text-muted-foreground">Loading ritual...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-32 pb-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl mb-4">Product not found</h1>
          <Link to="/collection">
            <Button>Return to Collection</Button>
          </Link>
        </div>
      </div>
    );
  }

  const imageSrc = PRODUCT_IMAGES[productId] || PRODUCT_IMAGES["1"];
  const relatedProducts = allProducts
    .filter((p) => p.id.toString() !== productId)
    .slice(0, 3);

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast.success(`${quantity}x ${product.name} added to cart`);
  };

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Back Button */}
        <Link
          to="/collection"
          className="inline-flex items-center space-x-2 mb-8 hover:text-emerald transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm font-light">Back to Collection</span>
        </Link>

        {/* Product Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Product Image */}
          <div className="aspect-square bg-card overflow-hidden">
            <img
              src={imageSrc}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <h1 className="font-display text-5xl md:text-6xl font-light mb-4">
                {product.name}
              </h1>
              <p className="text-2xl font-light text-muted-foreground mb-6">
                {product.description}
              </p>
              <p className="font-display text-4xl text-emerald">
                ₹{product.priceInr.toString()}
              </p>
            </div>

            <Separator />

            {/* Stock Status */}
            <div className="flex items-center space-x-2">
              <Package className="h-5 w-5 text-emerald" />
              <span className="text-sm font-light">
                {stock && stock > 0n
                  ? `${stock.toString()} units in stock`
                  : "Out of stock"}
              </span>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-light">Quantity:</span>
                <div className="flex items-center border border-border">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-muted transition-colors"
                  >
                    -
                  </button>
                  <span className="px-6 py-2 border-x border-border">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-muted transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={handleAddToCart}
                  size="lg"
                  className="flex-1 bg-emerald hover:bg-emerald/90 text-white py-6"
                  disabled={!stock || stock <= 0n}
                >
                  Add to Cart
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-emerald text-emerald hover:bg-emerald/10 py-6 px-8"
                >
                  Subscribe &amp; Save 10%
                </Button>
              </div>
            </div>

            <Separator />

            {/* Benefits */}
            <div>
              <h3 className="font-display text-2xl mb-4">Benefits</h3>
              <ul className="space-y-3">
                {product.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start space-x-3">
                    <Check className="h-5 w-5 text-emerald mt-0.5 shrink-0" />
                    <span className="font-light">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Separator />

            {/* Suggested Usage */}
            <div>
              <h3 className="font-display text-2xl mb-3">
                Suggested Ritual Timing
              </h3>
              <p className="font-light text-muted-foreground">
                {product.usageTiming}
              </p>
            </div>
          </div>
        </div>

        {/* Ingredients Section */}
        <div className="bg-card p-12 mb-24">
          <h2 className="font-display text-4xl mb-8 text-center">
            Ingredient Origins
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {product.ingredients.map((ingredient) => (
              <div key={ingredient.name} className="space-y-2">
                <h4 className="font-display text-xl text-emerald">
                  {ingredient.name}
                </h4>
                <p className="text-sm font-light text-muted-foreground">
                  Origin: {ingredient.origin}
                </p>
                <p className="text-sm font-light">{ingredient.function}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-24">
          <h2 className="font-display text-4xl mb-8 text-center">
            Certifications
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {product.certifications.map((cert) => (
              <div
                key={cert}
                className="flex items-center space-x-2 px-6 py-3 border border-emerald/30"
              >
                <Check className="h-4 w-4 text-emerald" />
                <span className="text-xs font-mono uppercase tracking-wide">
                  {cert}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="font-display text-4xl mb-8 text-center">
              Explore Other Rituals
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id.toString()} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

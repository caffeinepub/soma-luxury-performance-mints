import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Separator } from "../components/ui/separator";
import { useCartStore } from "../store/cartStore";

const PRODUCT_IMAGES: Record<string, string> = {
  "1": "/assets/uploads/images-3.jpg",
  "2": "/assets/uploads/10ml_Sliding_Tray_Container_White_Black_and_Sliver-1.webp",
  "3": "/assets/uploads/images-3.jpg",
  "4": "/assets/uploads/10ml_Sliding_Tray_Container_White_Black_and_Sliver-1.webp",
  "5": "/assets/uploads/images-3.jpg",
};

export function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } =
    useCartStore();

  const totalPrice = getTotalPrice();
  const estimatedTax = totalPrice * 0.18; // 18% GST estimate
  const finalTotal = totalPrice + estimatedTax;

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-24 flex items-center justify-center">
        <div className="text-center max-w-md">
          <ShoppingBag className="h-24 w-24 mx-auto mb-6 text-muted-foreground" />
          <h1 className="font-display text-4xl mb-4">Your cart is empty</h1>
          <p className="text-lg font-light text-muted-foreground mb-8">
            Begin your ritual. Explore our collection of performance mints.
          </p>
          <Link to="/collection">
            <Button
              size="lg"
              className="bg-emerald hover:bg-emerald/90 text-white"
            >
              Shop The Collection
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
        <h1 className="font-display text-5xl md:text-6xl font-light mb-12">
          Your Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => {
              const imageSrc =
                PRODUCT_IMAGES[item.product.id.toString()] ||
                PRODUCT_IMAGES["1"];
              const itemTotal = Number(item.product.priceInr) * item.quantity;

              return (
                <div
                  key={item.product.id.toString()}
                  className="flex gap-6 p-6 border border-border"
                >
                  {/* Product Image */}
                  <Link
                    to="/product/$productId"
                    params={{ productId: item.product.id.toString() }}
                    className="shrink-0"
                  >
                    <img
                      src={imageSrc}
                      alt={item.product.name}
                      className="w-32 h-32 object-cover hover:scale-105 transition-transform"
                    />
                  </Link>

                  {/* Product Info */}
                  <div className="flex-1 space-y-3">
                    <div>
                      <Link
                        to="/product/$productId"
                        params={{ productId: item.product.id.toString() }}
                        className="hover:text-emerald transition-colors"
                      >
                        <h3 className="font-display text-2xl">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-sm font-light text-muted-foreground">
                        {item.product.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-border">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="p-2 hover:bg-muted transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="px-6 py-2 border-x border-border font-light">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="p-2 hover:bg-muted transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Price & Remove */}
                      <div className="flex items-center gap-6">
                        <p className="font-display text-xl">
                          ₹{itemTotal.toLocaleString()}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeItem(item.product.id)}
                          className="text-destructive hover:text-destructive/80 transition-colors"
                          aria-label="Remove from cart"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Clear Cart */}
            <Button
              variant="ghost"
              onClick={clearCart}
              className="text-destructive hover:text-destructive/80 hover:bg-destructive/10"
            >
              Clear Cart
            </Button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 p-8 border border-border bg-card space-y-6">
              <h2 className="font-display text-3xl">Order Summary</h2>

              <Separator />

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-light">Subtotal</span>
                  <span className="font-light">
                    ₹{totalPrice.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-light text-sm text-muted-foreground">
                    Estimated Tax (18% GST)
                  </span>
                  <span className="font-light text-sm">
                    ₹{estimatedTax.toFixed(0)}
                  </span>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between items-baseline">
                <span className="font-display text-2xl">Total</span>
                <span className="font-display text-3xl text-emerald">
                  ₹
                  {finalTotal.toLocaleString(undefined, {
                    maximumFractionDigits: 0,
                  })}
                </span>
              </div>

              <Link to="/checkout">
                <Button
                  size="lg"
                  className="w-full bg-emerald hover:bg-emerald/90 text-white py-6"
                >
                  Proceed to Checkout
                </Button>
              </Link>

              <Link to="/collection">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full border-border"
                >
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

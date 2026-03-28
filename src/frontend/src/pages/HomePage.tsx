import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Droplet,
  Leaf,
  Shield,
  Sparkles,
} from "lucide-react";
import { Suspense, lazy, useState } from "react";
import type { Product } from "../backend.d";
import { ProductCard } from "../components/ProductCard";
import { Button } from "../components/ui/button";
import { useGetAllProducts } from "../hooks/useQueries";

const Hero3DScene = lazy(() =>
  import("../components/Hero3DScene").then((mod) => ({
    default: mod.Hero3DScene,
  })),
);

// Product images mapping
const PRODUCT_IMAGES: Record<string, string> = {
  "1": "/assets/uploads/Gemini_Generated_Image_sf9e0csf9e0csf9e-4.png",
  "2": "/assets/uploads/Gemini_Generated_Image_10qq4v10qq4v10qq-2.png",
  "3": "/assets/uploads/Gemini_Generated_Image_hgi9xuhgi9xuhgi9-1.png",
  "4": "/assets/uploads/Gemini_Generated_Image_ja6sw3ja6sw3ja6s-5.png",
};

const TESTIMONIALS = [
  {
    quote: "A ritual I look forward to.",
    attribution: "Fine dining placement mention",
  },
  {
    quote: "Elevated every detail.",
    attribution: "Boutique café partnership",
  },
  {
    quote: "Private members clubs approved.",
    attribution: "Luxury club endorsement",
  },
];

export function HomePage() {
  const { data: products = [], isLoading } = useGetAllProducts();
  const [selectedQuizOption, setSelectedQuizOption] = useState<string | null>(
    null,
  );

  const quizOptions = [
    { label: "Morning vitality", productId: "1", icon: Sparkles },
    { label: "After exertion", productId: "2", icon: Shield },
    { label: "Classic reset", productId: "3", icon: Leaf },
    { label: "Gut health", productId: "4", icon: Droplet },
  ];

  const selectedProduct = products.find(
    (p) => p.id.toString() === selectedQuizOption,
  );

  return (
    <div className="min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden grain bg-charcoal">
        {/* 3D Background */}
        <div className="absolute inset-0 opacity-40">
          <Suspense fallback={<div className="w-full h-full bg-charcoal" />}>
            <Hero3DScene />
          </Suspense>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-6 text-center text-background">
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-light mb-6 tracking-tight">
            Rituals for the Modern Body.
          </h1>
          <p className="text-xl md:text-2xl font-light mb-12 max-w-3xl mx-auto text-silver">
            Fresh breath. Functional power.
            <br />
            Crafted for those who move differently.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/collection">
              <Button
                size="lg"
                className="bg-background text-charcoal hover:bg-background/90 px-8 py-6 text-lg"
                data-ocid="hero.primary_button"
              >
                Shop The Collection
              </Button>
            </Link>
            <a href="#philosophy">
              <Button
                size="lg"
                variant="outline"
                className="border-background text-background hover:bg-background/10 px-8 py-6 text-lg"
                data-ocid="hero.secondary_button"
              >
                Discover The Ritual
              </Button>
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-background/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-background/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* 2. BRAND PHILOSOPHY */}
      <section id="philosophy" className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl text-center">
          <h2 className="font-display text-5xl md:text-7xl font-light mb-8">
            Not a Mint. A Performance Ritual.
          </h2>
          <div className="prose prose-lg max-w-2xl mx-auto">
            <p className="text-xl font-light leading-relaxed text-muted-foreground">
              Most mouth fresheners mask.
              <br />
              <span className="text-foreground font-medium">
                SOMA corrects.
              </span>
            </p>
            <p className="text-lg font-light leading-relaxed mt-6">
              Formulated with certified botanicals, adaptogens, and mineral
              purity. Engineered for clarity, digestion, recovery, and immunity.
            </p>
          </div>
        </div>
      </section>

      {/* 3. HERO PRODUCT FEATURE (Daily Dose) */}
      <section className="py-24 lg:py-32 bg-charcoal text-background grain">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Product Image */}
            <div className="relative">
              <div className="aspect-square overflow-hidden rounded-none">
                <img
                  src="/assets/uploads/Gemini_Generated_Image_sf9e0csf9e0csf9e-4.png"
                  alt="Daily Dose Tin"
                  className="w-full h-full object-cover animate-float"
                />
              </div>
            </div>

            {/* Product Story */}
            <div className="space-y-8">
              <div>
                <p className="text-gold text-sm font-mono uppercase tracking-wider mb-3">
                  Featured Ritual
                </p>
                <h2 className="font-display text-5xl md:text-6xl font-light mb-4">
                  Daily Dose
                </h2>
                <p className="text-xl font-light text-silver">
                  The Essential Top-Up. Vitality & Daily Wellness.
                </p>
              </div>

              <ul className="space-y-4">
                {[
                  "Vitamin D3 for bone health and immunity",
                  "B12 Methylcobalamin Complex",
                  "Sustained vitality without pills or powders",
                  "Compressed Seed-Matrix Pearl technology",
                  "Reusable precision-milled slider tin",
                ].map((feature) => (
                  <li key={feature} className="flex items-start space-x-3">
                    <Check className="h-5 w-5 text-gold mt-1 shrink-0" />
                    <span className="font-light">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link to="/product/$productId" params={{ productId: "1" }}>
                <Button
                  size="lg"
                  className="bg-gold text-charcoal hover:bg-gold/90 px-8"
                  data-ocid="energy.primary_button"
                >
                  Experience Daily Dose
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COLLECTION GRID */}
      <section id="collection" className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="font-display text-5xl md:text-6xl font-light mb-4">
              The Collection
            </h2>
            <p className="text-lg font-light text-muted-foreground max-w-2xl mx-auto">
              Four rituals. Four intentions. One commitment to purity.
            </p>
          </div>

          {isLoading ? (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
              data-ocid="collection.loading_state"
            >
              {["s1", "s2", "s3", "s4"].map((sk) => (
                <div
                  key={sk}
                  className="aspect-[3/4] bg-muted animate-pulse rounded-none"
                />
              ))}
            </div>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
              data-ocid="collection.list"
            >
              {products.map((product) => (
                <ProductCard key={product.id.toString()} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. INGREDIENT TRANSPARENCY */}
      <section id="ingredients" className="py-24 lg:py-32 bg-card">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-display text-5xl md:text-6xl font-light mb-16">
            Certified Clean.
          </h2>

          {/* Ingredient Origins */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              { name: "Organic Fennel", origin: "Rajasthan", icon: Leaf },
              { name: "Ashwagandha", origin: "Madhya Pradesh", icon: Droplet },
              { name: "Peppermint", origin: "Himalayan belt", icon: Sparkles },
              {
                name: "Natural Caffeine",
                origin: "Green tea extract",
                icon: Shield,
              },
            ].map((ingredient) => (
              <div key={ingredient.name} className="space-y-3">
                <div className="mx-auto w-16 h-16 rounded-full bg-emerald/10 flex items-center justify-center mb-4">
                  <ingredient.icon className="h-8 w-8 text-emerald" />
                </div>
                <h3 className="font-display text-xl">{ingredient.name}</h3>
                <p className="text-sm text-muted-foreground font-light">
                  {ingredient.origin}
                </p>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            {[
              "FSSAI Certified",
              "Non-GMO",
              "No Artificial Color",
              "No Refined Sugar",
              "Microplastic-Free Tested",
            ].map((cert) => (
              <div
                key={cert}
                className="flex items-center space-x-2 px-4 py-2 border border-emerald/30 rounded-none"
              >
                <Check className="h-4 w-4 text-emerald" />
                <span className="text-xs font-mono uppercase tracking-wide">
                  {cert}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PACKAGING & SUSTAINABILITY */}
      <section
        id="packaging"
        className="py-24 lg:py-32 bg-charcoal text-background grain"
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="order-2 lg:order-1 aspect-square overflow-hidden">
              <img
                src="/assets/uploads/Gemini_Generated_Image_hgi9xuhgi9xuhgi9-1.png"
                alt="SOMA Sustainable Packaging"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2 space-y-8">
              <h2 className="font-display text-5xl md:text-6xl font-light">
                Designed to Be Kept.
              </h2>

              <ul className="space-y-4">
                {[
                  "Reusable brushed metal slider tin",
                  "Zero single-use plastic",
                  "Refill pouches coming soon",
                  "Minimal carbon footprint sourcing",
                ].map((point) => (
                  <li key={point} className="flex items-start space-x-3">
                    <Check className="h-5 w-5 text-gold mt-1 shrink-0" />
                    <span className="font-light text-lg">{point}</span>
                  </li>
                ))}
              </ul>

              <p className="text-silver font-light italic">
                Our tins are precision-engineered to last a lifetime. Keep them.
                Refill them. Pass them down.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SOCIAL PROOF */}
      <section id="social-proof" className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-display text-5xl md:text-6xl font-light mb-16">
            Trusted by the Discerning.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {TESTIMONIALS.map((testimonial) => (
              <div key={testimonial.quote} className="space-y-4">
                <p className="font-display text-2xl italic text-muted-foreground">
                  "{testimonial.quote}"
                </p>
                <p className="text-sm font-light text-muted-foreground">
                  {testimonial.attribution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. RITUAL FINDER QUIZ */}
      <section id="quiz" className="py-24 lg:py-32 bg-card">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="font-display text-5xl md:text-6xl font-light mb-4">
              Find Your Ritual.
            </h2>
            <p className="text-lg font-light text-muted-foreground">
              When do you need SOMA?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {quizOptions.map((option) => (
              <button
                key={option.label}
                type="button"
                onClick={() => setSelectedQuizOption(option.productId)}
                data-ocid="quiz.toggle"
                className={`p-8 border transition-all duration-300 ${
                  selectedQuizOption === option.productId
                    ? "border-emerald bg-emerald/5 shadow-glow"
                    : "border-border hover:border-emerald/50 hover:bg-emerald/5"
                }`}
              >
                <option.icon className="h-10 w-10 mx-auto mb-4 text-emerald" />
                <p className="font-display text-2xl">{option.label}</p>
              </button>
            ))}
          </div>

          {selectedProduct && (
            <div className="p-8 border border-emerald bg-background">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <img
                  src={PRODUCT_IMAGES[selectedProduct.id.toString()]}
                  alt={selectedProduct.name}
                  className="w-48 h-48 object-cover"
                />
                <div className="flex-1 space-y-4">
                  <h3 className="font-display text-3xl">
                    {selectedProduct.name}
                  </h3>
                  <p className="text-muted-foreground font-light">
                    {selectedProduct.description}
                  </p>
                  <Link
                    to="/product/$productId"
                    params={{ productId: selectedProduct.id.toString() }}
                  >
                    <Button
                      className="bg-emerald hover:bg-emerald/90 text-white"
                      data-ocid="quiz.primary_button"
                    >
                      Explore {selectedProduct.name}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 9. SUBSCRIPTION MODEL */}
      <section
        id="subscription"
        className="py-24 lg:py-32 bg-charcoal text-background grain"
      >
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl text-center">
          <h2 className="font-display text-5xl md:text-6xl font-light mb-8">
            Stay In Ritual.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {[
              "Monthly delivery",
              "Members-only limited drops",
              "Early access",
              "10% savings",
            ].map((benefit) => (
              <div
                key={benefit}
                className="flex items-center justify-center space-x-3 p-4"
              >
                <Check className="h-5 w-5 text-gold shrink-0" />
                <span className="font-light text-lg">{benefit}</span>
              </div>
            ))}
          </div>

          <Button
            size="lg"
            className="bg-gold text-charcoal hover:bg-gold/90 px-12 py-6 text-lg"
            data-ocid="subscription.primary_button"
          >
            Subscribe Now
          </Button>
        </div>
      </section>
    </div>
  );
}

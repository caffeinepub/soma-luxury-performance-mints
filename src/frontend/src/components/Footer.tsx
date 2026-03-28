import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { useState } from "react";
import { SiInstagram } from "react-icons/si";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter logic would go here
    console.log("Newsletter signup:", email);
    setEmail("");
  };

  return (
    <footer className="bg-charcoal text-background">
      <div className="container mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
          {/* Shop */}
          <div>
            <h4 className="font-display text-lg mb-6 text-gold">Shop</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/collection"
                  className="text-sm font-light hover:text-gold transition-colors"
                >
                  Collection
                </Link>
              </li>
              <li>
                <Link
                  to="/product/$productId"
                  params={{ productId: "1" }}
                  className="text-sm font-light hover:text-gold transition-colors"
                >
                  Energy
                </Link>
              </li>
              <li>
                <Link
                  to="/product/$productId"
                  params={{ productId: "2" }}
                  className="text-sm font-light hover:text-gold transition-colors"
                >
                  Immunity
                </Link>
              </li>
              <li>
                <Link
                  to="/product/$productId"
                  params={{ productId: "3" }}
                  className="text-sm font-light hover:text-gold transition-colors"
                >
                  Digestive
                </Link>
              </li>
              <li>
                <Link
                  to="/product/$productId"
                  params={{ productId: "4" }}
                  className="text-sm font-light hover:text-gold transition-colors"
                >
                  Calm
                </Link>
              </li>
              <li>
                <Link
                  to="/product/$productId"
                  params={{ productId: "5" }}
                  className="text-sm font-light hover:text-gold transition-colors"
                >
                  Recovery
                </Link>
              </li>
            </ul>
          </div>

          {/* Rituals */}
          <div>
            <h4 className="font-display text-lg mb-6 text-gold">Rituals</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="/#quiz"
                  className="text-sm font-light hover:text-gold transition-colors"
                >
                  Find Your Ritual
                </a>
              </li>
              <li>
                <a
                  href="/#subscription"
                  className="text-sm font-light hover:text-gold transition-colors"
                >
                  Subscription
                </a>
              </li>
              <li>
                <a
                  href="/#collection"
                  className="text-sm font-light hover:text-gold transition-colors"
                >
                  Bundles
                </a>
              </li>
            </ul>
          </div>

          {/* Sustainability */}
          <div>
            <h4 className="font-display text-lg mb-6 text-gold">
              Sustainability
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="/#packaging"
                  className="text-sm font-light hover:text-gold transition-colors"
                >
                  Packaging
                </a>
              </li>
              <li>
                <a
                  href="/#ingredients"
                  className="text-sm font-light hover:text-gold transition-colors"
                >
                  Certifications
                </a>
              </li>
              <li>
                <a
                  href="/#ingredients"
                  className="text-sm font-light hover:text-gold transition-colors"
                >
                  Ingredients
                </a>
              </li>
            </ul>
          </div>

          {/* Brand */}
          <div>
            <h4 className="font-display text-lg mb-6 text-gold">Brand</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="/#philosophy"
                  className="text-sm font-light hover:text-gold transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/#social-proof"
                  className="text-sm font-light hover:text-gold transition-colors"
                >
                  Press
                </a>
              </li>
              <li>
                <a
                  href="/#collection"
                  className="text-sm font-light hover:text-gold transition-colors"
                >
                  Wholesale &amp; Hospitality
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-display text-lg mb-6 text-gold">Connect</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="/#philosophy"
                  className="text-sm font-light hover:text-gold transition-colors"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-sm font-light hover:text-gold transition-colors"
                >
                  <SiInstagram className="h-4 w-4" />
                  <span>Instagram</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-primary/20 pt-12 mb-12">
          <div className="max-w-md">
            <h4 className="font-display text-2xl mb-4 text-gold">
              Join The Inner Circle
            </h4>
            <p className="text-sm font-light mb-6 text-muted-foreground">
              Exclusive access to limited drops, rituals, and the art of
              intentional living.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-primary/10 border-primary/20 text-background placeholder:text-muted-foreground"
              />
              <Button
                type="submit"
                className="bg-gold text-charcoal hover:bg-gold/90"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm font-light text-muted-foreground">
          <p>© {new Date().getFullYear()} SOMA. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Built with <Heart className="h-4 w-4 text-gold fill-gold" /> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

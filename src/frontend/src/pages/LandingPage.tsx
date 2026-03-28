import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Brain,
  Check,
  ChevronRight,
  Eye,
  Github,
  Globe,
  Hand,
  Layers,
  Linkedin,
  Lock,
  Menu,
  Play,
  RefreshCw,
  Shield,
  TrendingUp,
  Twitter,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Scroll Reveal Hook ───────────────────────────────────────────────────────
function useScrollReveal() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

// ─── Scroll to section ───────────────────────────────────────────────────────
function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const PROBLEMS = [
  {
    rank: 1,
    problem: "Cross-App Data Fragmentation",
    urgency: "9.5/10",
    pay: "High ($10–20/mo)",
    growing: true,
  },
  {
    rank: 2,
    problem: "Notification Spam & Context Loss",
    urgency: "9.0/10",
    pay: "High ($5–10/mo)",
    growing: true,
  },
  {
    rank: 3,
    problem: "Background Battery Drain",
    urgency: "8.5/10",
    pay: "Medium ($5/mo)",
    growing: false,
  },
  {
    rank: 4,
    problem: "Doomscrolling & Time Theft",
    urgency: "8.0/10",
    pay: "High ($10/mo)",
    growing: true,
  },
  {
    rank: 5,
    problem: "Storage & Cache Bloat",
    urgency: "7.5/10",
    pay: "Medium ($3/mo)",
    growing: false,
  },
  {
    rank: 6,
    problem: "Stupid Default Assistants",
    urgency: "7.0/10",
    pay: "Low (Free)",
    growing: true,
  },
  {
    rank: 7,
    problem: "Invisible Privacy Leaks",
    urgency: "6.5/10",
    pay: "Medium ($5/mo)",
    growing: true,
  },
  {
    rank: 8,
    problem: "Software-Induced Lag",
    urgency: "6.0/10",
    pay: "Low",
    growing: false,
  },
  {
    rank: 9,
    problem: "Poor Cellular Handoffs",
    urgency: "5.0/10",
    pay: "Low",
    growing: false,
  },
  {
    rank: 10,
    problem: "Screen Glare",
    urgency: "4.0/10",
    pay: "Low",
    growing: false,
  },
];

const HOW_IT_WORKS = [
  {
    icon: Eye,
    title: "The Eyes",
    desc: "Uses Android AccessibilityService to take a millisecond snapshot of your screen. Maps every button, text, and element with invisible bounding boxes.",
    color: "from-blue-500/20 to-blue-600/5",
    iconColor: "text-blue-400",
  },
  {
    icon: Brain,
    title: "The Brain",
    desc: "An on-device Vision-Language Model reads the screen like a human. Extracts intent, identifies targets, understands context across apps.",
    color: "from-violet-500/20 to-violet-600/5",
    iconColor: "text-violet-400",
  },
  {
    icon: Hand,
    title: "The Hands",
    desc: "Simulates human touches at precise X,Y coordinates. Opens apps, taps buttons, types text, and swipes — across any app, instantly.",
    color: "from-indigo-500/20 to-indigo-600/5",
    iconColor: "text-indigo-400",
  },
  {
    icon: RefreshCw,
    title: "The Feedback Loop",
    desc: 'Verifies every action by checking the screen again. Delivers a clean summary: "Uber booked to 123 Main St. Arriving in 4 mins."',
    color: "from-cyan-500/20 to-cyan-600/5",
    iconColor: "text-cyan-400",
  },
];

const COMPARISON = [
  {
    feature: "Works without APIs",
    omni: true,
    siri: false,
    rabbit: false,
    zapier: false,
  },
  {
    feature: "100% On-Device Privacy",
    omni: true,
    siri: false,
    rabbit: false,
    zapier: false,
  },
  {
    feature: "Works on Every App",
    omni: true,
    siri: false,
    rabbit: true,
    zapier: false,
  },
  {
    feature: "No Extra Hardware",
    omni: true,
    siri: true,
    rabbit: false,
    zapier: true,
  },
  {
    feature: "Natural Language Commands",
    omni: true,
    siri: true,
    rabbit: true,
    zapier: false,
  },
  {
    feature: "Cross-App Automation",
    omni: true,
    siri: false,
    rabbit: false,
    zapier: true,
  },
];

const TRENDS = [
  {
    icon: Layers,
    title: "Subscription Fatigue",
    desc: "Users want one AI tool to rule them all, not 15 fragmented SaaS subscriptions.",
  },
  {
    icon: Zap,
    title: "Edge AI",
    desc: "Small Language Models running locally make zero-latency, private AI possible today.",
  },
  {
    icon: Globe,
    title: "Death of API Dependency",
    desc: "VLMs replace the need for official API handshakes between apps entirely.",
  },
  {
    icon: TrendingUp,
    title: "Attention Economy Backlash",
    desc: "Consumers actively seek tools to reduce screen time and automate chores.",
  },
  {
    icon: Lock,
    title: "Hyper-Personalized Context",
    desc: "Users demand AI that remembers their preferences without constant prompting.",
  },
];

const ROADMAP = [
  {
    phase: "Phase 1",
    period: "Months 1–12",
    title: "Proof of Concept",
    milestones: [
      "Android VLM build",
      "Private beta (invite-only)",
      "100K active users",
      "$15M Series A",
    ],
    color: "border-blue-500/50 bg-blue-500/5",
    dot: "bg-blue-500",
  },
  {
    phase: "Phase 2",
    period: "Months 13–24",
    title: "Monetization & B2B",
    milestones: [
      "iOS launch",
      "Omni Builder (share workflows)",
      "Enterprise tier",
      "$10M ARR · $50M Series B",
    ],
    color: "border-violet-500/50 bg-violet-500/5",
    dot: "bg-violet-500",
  },
  {
    phase: "Phase 3",
    period: "Months 25–36",
    title: "OEM Takeover",
    milestones: [
      "License to Android OEMs",
      "10M+ devices",
      "$100M ARR",
      "$1 Billion valuation",
    ],
    color: "border-cyan-500/50 bg-cyan-500/5",
    dot: "bg-cyan-400",
  },
];

// ─── Main Component ────────────────────────────────────────────────────────────
export function LandingPage() {
  const [email, setEmail] = useState("");
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);
  const [isAnnual, setIsAnnual] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [spotsRemaining] = useState(4847);

  const heroRef = useScrollReveal();
  const problemRef = useScrollReveal();
  const howItWorksRef = useScrollReveal();
  const demoRef = useScrollReveal();
  const marketRef = useScrollReveal();
  const whyRef = useScrollReveal();
  const pricingRef = useScrollReveal();
  const guaranteeRef = useScrollReveal();
  const roadmapRef = useScrollReveal();
  const waitlistRef = useScrollReveal();

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setWaitlistSubmitted(true);
    toast.success("You're on the list! Check your email for confirmation.");
  };

  const proPrice = isAnnual ? (9.99 * 0.8).toFixed(2) : "9.99";
  const enterprisePrice = isAnnual ? (29.99 * 0.8).toFixed(2) : "29.99";

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ─── Navbar ─────────────────────────────────────────────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl"
        data-ocid="navbar.panel"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo badge */}
          <a
            href="/"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-surface hover:border-primary/50 transition-colors"
            data-ocid="navbar.link"
          >
            <img
              src="/assets/generated/omnilayer-logo-transparent.dim_400x120.png"
              alt="OmniLayer"
              className="h-6 w-auto"
            />
          </a>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-6"
            aria-label="Primary navigation"
          >
            {["Features", "How it Works", "Pricing", "Roadmap"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => scrollTo(item.toLowerCase().replace(/ /g, "-"))}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-ocid={`navbar.${item.toLowerCase().replace(/ /g, "-")}.link`}
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              size="sm"
              className="hidden md:flex bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-full px-5"
              onClick={() => scrollTo("waitlist")}
              data-ocid="navbar.cta.button"
            >
              Get Early Access
            </Button>
            <button
              type="button"
              className="md:hidden text-muted-foreground"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              data-ocid="navbar.menu.button"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-border bg-background/95 px-4 py-4 flex flex-col gap-3">
            {["Features", "How it Works", "Pricing", "Roadmap"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  scrollTo(item.toLowerCase().replace(/ /g, "-"));
                  setMenuOpen(false);
                }}
                className="text-sm text-muted-foreground hover:text-foreground text-left transition-colors"
              >
                {item}
              </button>
            ))}
            <Button
              size="sm"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-full w-fit"
              onClick={() => {
                scrollTo("waitlist");
                setMenuOpen(false);
              }}
            >
              Get Early Access
            </Button>
          </div>
        )}
      </header>

      <main>
        {/* ─── Hero ───────────────────────────────────────────────────── */}
        <section
          id="features"
          ref={heroRef as React.RefObject<HTMLElement>}
          className="section-reveal pt-32 pb-20 px-4 sm:px-6 max-w-6xl mx-auto"
          data-ocid="hero.section"
        >
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: text */}
            <div className="flex flex-col gap-6">
              <Badge
                variant="outline"
                className="w-fit rounded-full border-primary/40 text-primary bg-primary/10 text-xs font-medium px-3 py-1"
              >
                🚀 Now accepting early access applications
              </Badge>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
                Stop working{" "}
                <span className="gradient-text">for your phone.</span> Let your
                phone work for you.
              </h1>

              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-xl">
                OmniLayer is the world's first visual AI agent that connects
                your disconnected apps. Tell it what you want, and watch it
                navigate your screen, copy, paste, and execute tasks across any
                app — automatically and privately.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-7 shadow-glow"
                  onClick={() => scrollTo("waitlist")}
                  data-ocid="hero.primary.button"
                >
                  Get Early Access — Only 5,000 Spots
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border hover:border-primary/50 rounded-full px-7"
                  onClick={() => scrollTo("how-it-works")}
                  data-ocid="hero.secondary.button"
                >
                  See How It Works
                </Button>
              </div>

              <div className="flex items-center gap-6 pt-2">
                {["100% Private", "No APIs Needed", "Every App"].map(
                  (label) => (
                    <div
                      key={label}
                      className="flex items-center gap-1.5 text-xs text-muted-foreground"
                    >
                      <Check className="h-3.5 w-3.5 text-primary" />
                      {label}
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Right: phone mockup */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-56 h-96 animate-float">
                {/* Glow rings */}
                <div className="absolute inset-[-40px] rounded-full border border-primary/20 animate-orbit" />
                <div className="absolute inset-[-70px] rounded-full border border-violet-500/10 animate-orbit-reverse" />
                <div className="absolute inset-0 rounded-full bg-primary/5 blur-3xl animate-glow-pulse" />

                {/* Phone shape */}
                <div className="relative w-full h-full bg-surface border border-border rounded-[2.5rem] overflow-hidden shadow-lift animate-glow-pulse">
                  {/* Notch */}
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-background rounded-full" />

                  {/* Screen content */}
                  <div className="absolute inset-2 top-10 rounded-[2rem] bg-background overflow-hidden">
                    {/* Status bar */}
                    <div className="h-6 bg-surface/50 flex items-center justify-between px-4">
                      <div className="text-[8px] text-muted-foreground">
                        9:41
                      </div>
                      <div className="flex gap-1">
                        <div className="w-3 h-1.5 rounded-sm bg-primary/60" />
                      </div>
                    </div>

                    {/* AI overlay indicator */}
                    <div className="m-2 p-2 rounded-xl bg-primary/10 border border-primary/30">
                      <div className="text-[7px] text-primary font-medium mb-1">
                        OmniLayer Active
                      </div>
                      <div className="flex gap-1">
                        {[
                          { w: "60%", d: "0s" },
                          { w: "40%", d: "0.3s" },
                          { w: "50%", d: "0.6s" },
                        ].map((bar) => (
                          <div
                            key={bar.d}
                            className="h-1 rounded-full bg-primary/60"
                            style={{ width: bar.w, animationDelay: bar.d }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* App tiles */}
                    <div className="grid grid-cols-4 gap-1.5 p-2">
                      {["💬", "📧", "🚗", "📅", "📝", "🔔", "📷", "⚙️"].map(
                        (emoji) => (
                          <div
                            key={emoji}
                            className="aspect-square rounded-xl bg-surface flex items-center justify-center text-sm"
                          >
                            {emoji}
                          </div>
                        ),
                      )}
                    </div>

                    {/* Command bar */}
                    <div className="mx-2 mt-2 p-2 rounded-xl bg-primary/20 border border-primary/40">
                      <div className="text-[7px] text-primary/80">
                        "Book an Uber to Sarah's restaurant..."
                      </div>
                    </div>
                  </div>

                  {/* Home indicator */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-16 h-1 bg-muted-foreground/40 rounded-full" />
                </div>
              </div>
            </div>
          </div>

          {/* App integration strip */}
          <div className="mt-16 pt-10 border-t border-border">
            <p className="text-center text-xs text-muted-foreground mb-6 uppercase tracking-widest">
              Works with every app. No APIs needed.
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
              {[
                "WhatsApp",
                "Gmail",
                "Uber",
                "Slack",
                "Google Calendar",
                "Notion",
              ].map((app) => (
                <div
                  key={app}
                  className="px-4 py-2 rounded-full border border-border bg-surface text-xs text-muted-foreground opacity-60 hover:opacity-100 transition-opacity"
                >
                  {app}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Problem ────────────────────────────────────────────────── */}
        <section
          id="problem"
          ref={problemRef as React.RefObject<HTMLElement>}
          className="section-reveal py-24 px-4 sm:px-6 bg-surface/30"
          data-ocid="problem.section"
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                Your Phone is Brilliant.{" "}
                <span className="gradient-text">The Software is Broken.</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We spend hours every day as manual routers between disjointed
                app silos — copying, pasting, switching, and repeating. Nobody
                is solving this at the universal software layer. Until now.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-border">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground w-12">
                      #
                    </TableHead>
                    <TableHead className="text-muted-foreground">
                      Problem
                    </TableHead>
                    <TableHead className="text-muted-foreground">
                      Urgency
                    </TableHead>
                    <TableHead className="text-muted-foreground">
                      Willingness to Pay
                    </TableHead>
                    <TableHead className="text-muted-foreground">
                      Growing?
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {PROBLEMS.map((row, i) => (
                    <TableRow
                      key={row.rank}
                      className={`border-border hover:bg-surface/50 transition-colors ${
                        i < 2 ? "bg-primary/5" : ""
                      }`}
                      data-ocid={`problem.item.${row.rank}`}
                    >
                      <TableCell className="font-mono text-muted-foreground text-sm">
                        {String(row.rank).padStart(2, "0")}
                      </TableCell>
                      <TableCell className="font-medium text-sm">
                        {row.rank <= 2 && (
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mr-2 align-middle" />
                        )}
                        {row.problem}
                      </TableCell>
                      <TableCell>
                        <span
                          className={`text-sm font-semibold ${
                            Number.parseFloat(row.urgency) >= 8.5
                              ? "text-red-400"
                              : Number.parseFloat(row.urgency) >= 7
                                ? "text-yellow-400"
                                : "text-muted-foreground"
                          }`}
                        >
                          {row.urgency}
                        </span>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {row.pay}
                      </TableCell>
                      <TableCell>
                        {row.growing ? (
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                            Yes ↑
                          </Badge>
                        ) : (
                          <Badge
                            variant="outline"
                            className="text-muted-foreground text-xs border-border"
                          >
                            No
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </section>

        {/* ─── How It Works ────────────────────────────────────────────── */}
        <section
          id="how-it-works"
          ref={howItWorksRef as React.RefObject<HTMLElement>}
          className="section-reveal py-24 px-4 sm:px-6"
          data-ocid="how-it-works.section"
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                One Command.{" "}
                <span className="gradient-text">Five Apps. Seconds.</span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                OmniLayer uses a 4-step pipeline that sees, understands, acts,
                and verifies — all on your device in milliseconds.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {HOW_IT_WORKS.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className={`relative p-6 rounded-2xl border border-border bg-gradient-to-br ${step.color} neon-border hover:border-primary/30 transition-all duration-300 group`}
                    data-ocid={`how-it-works.item.${i + 1}`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center border border-border group-hover:border-primary/30 transition-colors">
                        <Icon className={`h-5 w-5 ${step.iconColor}`} />
                      </div>
                      <span className="text-xs text-muted-foreground font-mono">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── Demo ───────────────────────────────────────────────────── */}
        <section
          id="demo"
          ref={demoRef as React.RefObject<HTMLElement>}
          className="section-reveal py-24 px-4 sm:px-6 bg-surface/30"
          data-ocid="demo.section"
        >
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                See <span className="gradient-text">OmniLayer in Action</span>
              </h2>
              <p className="text-muted-foreground">
                Watch the AI take control and execute cross-app tasks in real
                time.
              </p>
            </div>

            {/* 16:9 video placeholder */}
            <div
              className="relative w-full rounded-2xl border border-border bg-surface overflow-hidden"
              style={{ aspectRatio: "16/9" }}
            >
              {/* Shimmer overlay */}
              <div className="absolute inset-0 animate-shimmer" />

              {/* Grid pattern */}
              <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage:
                    "linear-gradient(oklch(var(--blue-glow)) 1px, transparent 1px), linear-gradient(90deg, oklch(var(--blue-glow)) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />

              {/* Center content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
                <div className="w-20 h-20 rounded-full border-2 border-primary/40 bg-primary/10 flex items-center justify-center animate-glow-pulse cursor-pointer hover:bg-primary/20 transition-colors">
                  <Play className="h-8 w-8 text-primary ml-1" />
                </div>
                <div className="text-center">
                  <p className="font-display font-bold text-xl mb-1">
                    Demo Dropping Soon
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Join the waitlist to get first access when the live demo
                    goes live.
                  </p>
                </div>
                <Button
                  variant="outline"
                  className="border-primary/40 text-primary hover:bg-primary/10 rounded-full"
                  onClick={() => scrollTo("waitlist")}
                  data-ocid="demo.waitlist.button"
                >
                  Join Waitlist for First Access
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Market Opportunity ────────────────────────────────────── */}
        <section
          id="market"
          ref={marketRef as React.RefObject<HTMLElement>}
          className="section-reveal py-24 px-4 sm:px-6"
          data-ocid="market.section"
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                A <span className="gradient-text">$63.6 Billion Problem.</span>{" "}
                No One is Solving It.
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                5.3 billion smartphone users. 3+ hours daily of manual
                app-switching. The market is massive, underserved, and ready.
              </p>
            </div>

            {/* Stat cards */}
            <div className="grid sm:grid-cols-3 gap-4 mb-14">
              {[
                {
                  label: "TAM",
                  value: "$63.6B",
                  desc: "Total Addressable Market",
                },
                {
                  label: "SAM",
                  value: "$8.4B",
                  desc: "Serviceable Addressable Market",
                },
                {
                  label: "SOM",
                  value: "$120M ARR",
                  desc: "Target within 36 months",
                },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className="p-6 rounded-2xl border border-border bg-surface text-center neon-border"
                  data-ocid={`market.item.${i + 1}`}
                >
                  <div className="text-xs text-muted-foreground mb-1 uppercase tracking-widest">
                    {stat.label}
                  </div>
                  <div className="font-display text-3xl sm:text-4xl font-bold gradient-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {stat.desc}
                  </div>
                </div>
              ))}
            </div>

            {/* Trends */}
            <h3 className="text-center font-display text-xl font-bold mb-6 text-muted-foreground">
              5 Trends Shaping Demand
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {TRENDS.map((trend, i) => {
                const Icon = trend.icon;
                return (
                  <div
                    key={trend.title}
                    className="p-4 rounded-xl border border-border bg-surface/50 hover:border-primary/30 transition-colors"
                    data-ocid={`market.trend.item.${i + 1}`}
                  >
                    <Icon className="h-4 w-4 text-primary mb-3" />
                    <div className="font-semibold text-sm mb-1">
                      {trend.title}
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {trend.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── Why OmniLayer ──────────────────────────────────────────── */}
        <section
          id="why-omnilayer"
          ref={whyRef as React.RefObject<HTMLElement>}
          className="section-reveal py-24 px-4 sm:px-6 bg-surface/30"
          data-ocid="why.section"
        >
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                Why <span className="gradient-text">OmniLayer Wins</span>
              </h2>
              <p className="text-muted-foreground">
                We're not another assistant. We're the first AI that operates at
                the visual layer.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-border">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground">
                      Feature
                    </TableHead>
                    <TableHead className="text-center">
                      <span className="gradient-text font-bold">OmniLayer</span>
                    </TableHead>
                    <TableHead className="text-center text-muted-foreground">
                      Siri / Google
                    </TableHead>
                    <TableHead className="text-center text-muted-foreground">
                      Rabbit R1
                    </TableHead>
                    <TableHead className="text-center text-muted-foreground">
                      Zapier Mobile
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {COMPARISON.map((row, i) => (
                    <TableRow
                      key={row.feature}
                      className="border-border hover:bg-surface/50"
                      data-ocid={`why.item.${i + 1}`}
                    >
                      <TableCell className="text-sm font-medium">
                        {row.feature}
                      </TableCell>
                      {(
                        [
                          ["omni", row.omni],
                          ["siri", row.siri],
                          ["rabbit", row.rabbit],
                          ["zapier", row.zapier],
                        ] as [string, boolean][]
                      ).map(([label, val]) => (
                        <TableCell key={label} className="text-center">
                          {val ? (
                            <Check className="h-4 w-4 text-green-400 mx-auto" />
                          ) : (
                            <X className="h-4 w-4 text-red-400/60 mx-auto" />
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </section>

        {/* ─── Pricing ────────────────────────────────────────────────── */}
        <section
          id="pricing"
          ref={pricingRef as React.RefObject<HTMLElement>}
          className="section-reveal py-24 px-4 sm:px-6"
          data-ocid="pricing.section"
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                Simple, Transparent{" "}
                <span className="gradient-text">Pricing</span>
              </h2>
              <p className="text-muted-foreground mb-6">
                Start free. Scale when you're ready.
              </p>

              {/* Annual toggle */}
              <div
                className="flex items-center justify-center gap-3"
                data-ocid="pricing.annual.toggle"
              >
                <span
                  className={`text-sm ${!isAnnual ? "text-foreground" : "text-muted-foreground"}`}
                >
                  Monthly
                </span>
                <Switch
                  checked={isAnnual}
                  onCheckedChange={setIsAnnual}
                  data-ocid="pricing.billing.switch"
                />
                <span
                  className={`text-sm ${isAnnual ? "text-foreground" : "text-muted-foreground"}`}
                >
                  Annual
                  <Badge className="ml-2 bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                    Save 20%
                  </Badge>
                </span>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Lite */}
              <div
                className="p-6 rounded-2xl border border-border bg-surface flex flex-col"
                data-ocid="pricing.lite.card"
              >
                <div className="mb-6">
                  <div className="text-sm text-muted-foreground mb-1">
                    Omni Lite
                  </div>
                  <div className="font-display text-4xl font-bold">Free</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Forever
                  </div>
                </div>
                <ul className="flex flex-col gap-3 flex-1 mb-6">
                  {[
                    "30 automations/month",
                    "Cloud-assisted processing",
                    "Basic cross-app flows",
                    "Community support",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  className="w-full rounded-full border-border hover:border-primary/50"
                  onClick={() => scrollTo("waitlist")}
                  data-ocid="pricing.lite.button"
                >
                  Start Free
                </Button>
              </div>

              {/* Pro — highlighted */}
              <div
                className="relative p-6 rounded-2xl border-2 border-primary/60 bg-gradient-to-br from-primary/10 to-violet-500/5 flex flex-col shadow-glow"
                data-ocid="pricing.pro.card"
              >
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground border-0 text-xs font-semibold px-3">
                  Most Popular
                </Badge>
                <div className="mb-6">
                  <div className="text-sm text-muted-foreground mb-1">
                    Omni Pro
                  </div>
                  <div className="flex items-end gap-1">
                    <span className="font-display text-4xl font-bold">
                      ${proPrice}
                    </span>
                    <span className="text-muted-foreground text-sm mb-1">
                      /mo
                    </span>
                  </div>
                  {isAnnual && (
                    <div className="text-xs text-green-400 mt-1">
                      Billed annually
                    </div>
                  )}
                </div>
                <ul className="flex flex-col gap-3 flex-1 mb-6">
                  {[
                    "Everything in Lite",
                    "Unlimited automations",
                    "100% On-device privacy",
                    "Universal Search",
                    "Priority support",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                  onClick={() => {
                    toast.info(
                      "Stripe checkout coming soon! Join the waitlist to be notified.",
                    );
                    scrollTo("waitlist");
                  }}
                  data-ocid="pricing.pro.button"
                >
                  Start Pro Trial
                </Button>
              </div>

              {/* Enterprise */}
              <div
                className="p-6 rounded-2xl border border-border bg-surface flex flex-col"
                data-ocid="pricing.enterprise.card"
              >
                <div className="mb-6">
                  <div className="text-sm text-muted-foreground mb-1">
                    Omni Enterprise
                  </div>
                  <div className="flex items-end gap-1">
                    <span className="font-display text-4xl font-bold">
                      ${enterprisePrice}
                    </span>
                    <span className="text-muted-foreground text-sm mb-1">
                      /mo
                    </span>
                  </div>
                  {isAnnual && (
                    <div className="text-xs text-green-400 mt-1">
                      Billed annually
                    </div>
                  )}
                </div>
                <ul className="flex flex-col gap-3 flex-1 mb-6">
                  {[
                    "Everything in Pro",
                    "Custom workflows",
                    "CRM integrations",
                    "Multi-device sync",
                    "Dedicated support",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  className="w-full rounded-full border-border hover:border-primary/50"
                  onClick={() => {
                    toast.info(
                      "Enterprise sales coming soon! Join the waitlist.",
                    );
                    scrollTo("waitlist");
                  }}
                  data-ocid="pricing.enterprise.button"
                >
                  Contact Sales
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Guarantee ──────────────────────────────────────────────── */}
        <section
          id="guarantee"
          ref={guaranteeRef as React.RefObject<HTMLElement>}
          className="section-reveal py-24 px-4 sm:px-6 bg-surface/30"
          data-ocid="guarantee.section"
        >
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-20 h-20 rounded-full border-2 border-primary/40 bg-primary/10 flex items-center justify-center mx-auto mb-8">
              <Shield className="h-10 w-10 text-primary" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">
              The <span className="gradient-text">10-Hour Guarantee</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">
              Try Omni Pro for{" "}
              <span className="text-foreground font-semibold">14 days</span>. If
              our dashboard doesn't prove we saved you at least{" "}
              <span className="text-foreground font-semibold">10 hours</span> of
              manual app-switching, we'll refund your subscription{" "}
              <span className="text-foreground font-semibold">AND</span> send
              you a{" "}
              <span className="text-foreground font-semibold">
                $50 Amazon Gift Card
              </span>
              .{" "}
              <span className="gradient-text font-bold">
                You have literally zero risk.
              </span>
            </p>
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-8 shadow-glow"
              onClick={() => scrollTo("waitlist")}
              data-ocid="guarantee.cta.button"
            >
              Claim Your Spot
            </Button>
          </div>
        </section>

        {/* ─── Roadmap ────────────────────────────────────────────────── */}
        <section
          id="roadmap"
          ref={roadmapRef as React.RefObject<HTMLElement>}
          className="section-reveal py-24 px-4 sm:px-6"
          data-ocid="roadmap.section"
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                The Path to <span className="gradient-text">a Billion</span>
              </h2>
              <p className="text-muted-foreground">
                A 36-month blueprint to redefine how humans interact with their
                phones.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {ROADMAP.map((phase, i) => (
                <div
                  key={phase.phase}
                  className={`p-6 rounded-2xl border ${phase.color} relative overflow-hidden`}
                  data-ocid={`roadmap.item.${i + 1}`}
                >
                  <div className="flex items-center gap-3 mb-1">
                    <div
                      className={`w-3 h-3 rounded-full ${phase.dot} shrink-0`}
                    />
                    <span className="text-xs text-muted-foreground uppercase tracking-widest">
                      {phase.period}
                    </span>
                  </div>
                  <div className="font-display font-bold text-xs text-muted-foreground mb-1 ml-6">
                    {phase.phase}
                  </div>
                  <h3 className="font-display font-bold text-xl ml-6 mb-4">
                    {phase.title}
                  </h3>
                  <ul className="flex flex-col gap-2 ml-6">
                    {phase.milestones.map((m) => (
                      <li
                        key={m}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <ChevronRight className="h-3.5 w-3.5 mt-0.5 shrink-0 text-muted-foreground" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Waitlist ───────────────────────────────────────────────── */}
        <section
          id="waitlist"
          ref={waitlistRef as React.RefObject<HTMLElement>}
          className="section-reveal py-24 px-4 sm:px-6 bg-surface/30"
          data-ocid="waitlist.section"
        >
          <div className="max-w-xl mx-auto text-center">
            <Badge
              variant="outline"
              className="border-primary/40 text-primary bg-primary/10 mb-6 text-xs px-3 py-1"
            >
              🔥 {spotsRemaining.toLocaleString()} spots remaining out of 5,000
            </Badge>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              Secure Your Spot —{" "}
              <span className="gradient-text">
                Only 5,000 Early Access Slots
              </span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Early access members get{" "}
              <span className="text-foreground font-semibold">
                3 months of Omni Pro free
              </span>{" "}
              on launch day.
            </p>

            {waitlistSubmitted ? (
              <div
                className="p-6 rounded-2xl border border-green-500/40 bg-green-500/10 text-center"
                data-ocid="waitlist.success_state"
              >
                <Check className="h-10 w-10 text-green-400 mx-auto mb-3" />
                <div className="font-display font-bold text-xl mb-1">
                  You're on the list! 🎉
                </div>
                <p className="text-sm text-muted-foreground">
                  We'll email you the moment OmniLayer launches. Your 3 free Pro
                  months are reserved.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleWaitlistSubmit}
                className="flex flex-col sm:flex-row gap-3"
                data-ocid="waitlist.form"
              >
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-surface border-border focus:border-primary/60 rounded-full px-5 h-12"
                  required
                  data-ocid="waitlist.input"
                />
                <Button
                  type="submit"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-7 h-12 shrink-0 shadow-glow"
                  data-ocid="waitlist.submit.button"
                >
                  Join Waitlist
                </Button>
              </form>
            )}

            <p className="text-xs text-muted-foreground mt-4">
              No spam. Unsubscribe anytime. Early access members get 3 months
              free Pro.
            </p>
          </div>
        </section>
      </main>

      {/* ─── Footer ─────────────────────────────────────────────────── */}
      <footer
        className="border-t border-border py-12 px-4 sm:px-6"
        data-ocid="footer.section"
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div className="col-span-1">
              <img
                src="/assets/generated/omnilayer-logo-transparent.dim_400x120.png"
                alt="OmniLayer"
                className="h-7 w-auto mb-3"
              />
              <p className="text-xs text-muted-foreground leading-relaxed">
                Building the operating system for human intent.
              </p>
            </div>

            {/* Product */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                Product
              </div>
              <ul className="flex flex-col gap-2">
                {["Features", "How it Works", "Pricing", "Roadmap"].map(
                  (link) => (
                    <li key={link}>
                      <button
                        type="button"
                        onClick={() =>
                          scrollTo(link.toLowerCase().replace(/ /g, "-"))
                        }
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        data-ocid={`footer.${link.toLowerCase().replace(/ /g, "-")}.link`}
                      >
                        {link}
                      </button>
                    </li>
                  ),
                )}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                Legal
              </div>
              <ul className="flex flex-col gap-2">
                {["Privacy Policy", "Terms of Service"].map((link) => (
                  <li key={link}>
                    <a
                      href="#legal"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                Follow
              </div>
              <div className="flex gap-3">
                {[
                  { Icon: Twitter, label: "X / Twitter", href: "#" },
                  { Icon: Linkedin, label: "LinkedIn", href: "#" },
                  { Icon: Github, label: "GitHub", href: "#" },
                ].map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-9 h-9 rounded-full border border-border bg-surface flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                    data-ocid={`footer.${label.split(" ")[0].toLowerCase()}.link`}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} OmniLayer Inc. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground">
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                className="hover:text-foreground transition-colors underline underline-offset-2"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

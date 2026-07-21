import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Home,
  Shield,
  Sparkles,
  Star,
  MapPin,
  Search,
  BarChart3,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSignedIn(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSignedIn(!!s));
    return () => sub.subscription.unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-hero text-white shadow-soft">
              <Home className="h-5 w-5" />
            </span>
            HomeTruth
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a href="#features" className="transition-colors hover:text-foreground">Features</a>
            <a href="#how" className="transition-colors hover:text-foreground">How it works</a>
            <a href="#trust" className="transition-colors hover:text-foreground">Why HomeTruth</a>
          </nav>
          <div className="flex items-center gap-2">
            {signedIn ? (
              <Button asChild size="sm">
                <Link to="/dashboard">Dashboard</Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="ghost" size="sm">
                  <Link to="/auth">Sign in</Link>
                </Button>
                <Button asChild size="sm">
                  <Link to="/auth" search={{ mode: "signup" }}>Get started</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-subtle" />
        <div
          className="absolute -top-40 right-[-10%] -z-10 h-[600px] w-[600px] rounded-full bg-gradient-hero opacity-20 blur-3xl animate-float"
          aria-hidden
        />
        <div className="mx-auto max-w-7xl px-6 pb-24 pt-20 md:pb-32 md:pt-28">
          <div className="grid gap-16 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-soft">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Built for Nigerian renters &amp; landlords
              </span>
              <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
                Rent with confidence.
                <br />
                <span className="bg-gradient-hero bg-clip-text text-transparent">
                  Know before you move.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                HomeTruth is the transparent way to find your next home. Verified listings,
                honest tenant reviews, liveability scores, and AI-powered insights — all in
                one beautifully simple platform.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="h-12 rounded-xl px-6 shadow-soft">
                  <Link to="/auth" search={{ mode: "signup" }}>
                    Find your home <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 rounded-xl px-6">
                  <Link to="/auth" search={{ mode: "signup", role: "landlord" }}>
                    List a property
                  </Link>
                </Button>
              </div>
              <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-accent" /> Verified landlords
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-accent" /> Honest reviews
                </div>
                <div className="hidden items-center gap-2 sm:flex">
                  <CheckCircle2 className="h-4 w-4 text-accent" /> AI-powered
                </div>
              </div>
            </div>

            {/* Hero card */}
            <div className="relative animate-fade-up">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-elegant">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Featured</p>
                    <h3 className="mt-1 font-display text-xl font-semibold">2-Bedroom Flat, Lekki Phase 1</h3>
                  </div>
                  <div className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
                    92 Liveability
                  </div>
                </div>
                <div className="mt-4 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-gradient-hero" />
                <div className="mt-4 flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" /> Lagos · Lekki Phase 1
                </div>
                <div className="mt-4 grid grid-cols-4 gap-2 text-center text-xs">
                  {[
                    { l: "Water", v: 5 },
                    { l: "Power", v: 4 },
                    { l: "Security", v: 5 },
                    { l: "Road", v: 4 },
                  ].map((s) => (
                    <div key={s.l} className="rounded-xl border border-border bg-background p-2">
                      <div className="flex items-center justify-center gap-0.5 text-accent">
                        {Array.from({ length: s.v }).map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-current" />
                        ))}
                      </div>
                      <div className="mt-1 text-muted-foreground">{s.l}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-end justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Annual rent</p>
                    <p className="font-display text-2xl font-bold">₦3,200,000</p>
                  </div>
                  <Button size="sm" className="rounded-lg">View details</Button>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-card p-4 shadow-soft md:block">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-accent">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">AI scam-check</p>
                    <p className="text-sm font-semibold">Listing verified</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
            Everything you need to rent smart.
          </h2>
          <p className="mt-4 text-muted-foreground">
            One platform combining the best of Airbnb, Property24 and Google Reviews — built
            specifically for long-term rentals in Nigeria.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Search,
              t: "Smart search & filters",
              d: "Filter by state, price, bedrooms, water, power, security, internet and more.",
            },
            {
              icon: Star,
              t: "Honest tenant reviews",
              d: "Real ratings across 12 categories including landlord, caretaker and value.",
            },
            {
              icon: Shield,
              t: "AI scam detection",
              d: "Every listing is scanned for red flags so you rent from real landlords only.",
            },
            {
              icon: BarChart3,
              t: "Liveability score",
              d: "A 0–100 score from water, power, security, roads and community reviews.",
            },
            {
              icon: MapPin,
              t: "Map view & directions",
              d: "Explore properties on Google Maps with nearby schools, markets and transport.",
            },
            {
              icon: MessageSquare,
              t: "Chat with landlords",
              d: "Book inspections and negotiate — no more shady middlemen.",
            },
          ].map((f) => (
            <div
              key={f.t}
              className="group rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">{f.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Split CTA */}
      <section id="how" className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-2">
          <CTA
            role="tenant"
            title="For tenants"
            headline="Discover homes you can actually trust."
            bullets={[
              "Browse verified listings across Nigeria",
              "Read real reviews from past tenants",
              "Compare with AI recommendations",
            ]}
            cta="I'm looking for a house"
          />
          <CTA
            role="landlord"
            title="For landlords"
            headline="List your property. Reach serious tenants."
            bullets={[
              "Upload photos & videos in minutes",
              "Get AI-suggested fair rent pricing",
              "Track views, bookings and reviews",
            ]}
            cta="I'm a landlord"
          />
        </div>
      </section>

      {/* Trust */}
      <section id="trust" className="bg-secondary text-secondary-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-3">
          {[
            { k: "12", l: "Review categories" },
            { k: "0–100", l: "Liveability score" },
            { k: "AI", l: "Scam detection built-in" },
          ].map((s) => (
            <div key={s.l}>
              <p className="font-display text-5xl font-bold text-white">{s.k}</p>
              <p className="mt-2 text-sm text-white/70">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} HomeTruth. Rent with confidence.</p>
          <p>Made for Nigerian renters &amp; landlords.</p>
        </div>
      </footer>
    </div>
  );
}

function CTA({
  role,
  title,
  headline,
  bullets,
  cta,
}: {
  role: "tenant" | "landlord";
  title: string;
  headline: string;
  bullets: string[];
  cta: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft md:p-10">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">{title}</p>
      <h3 className="mt-3 font-display text-3xl font-bold tracking-tight">{headline}</h3>
      <ul className="mt-6 space-y-3 text-sm">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-accent" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <Button asChild className="mt-8 h-11 rounded-xl">
        <Link to="/auth" search={{ mode: "signup", role }}>
          {cta} <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}

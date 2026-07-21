import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { DashboardShell, StatCard } from "@/components/dashboard-shell";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Star, Heart, Bell, BadgeCheck, Sparkles } from "lucide-react";

export const Route = createFileRoute("/_authenticated/tenant")({
  component: TenantDashboard,
});

function TenantDashboard() {
  const { data: profile } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return null;
      const { data } = await supabase.from("profiles").select("*").eq("id", u.user.id).maybeSingle();
      return data;
    },
  });

  const { data: properties } = useQuery({
    queryKey: ["properties-featured"],
    queryFn: async () => {
      const { data } = await supabase
        .from("properties")
        .select("*")
        .eq("available", true)
        .order("created_at", { ascending: false })
        .limit(6);
      return data ?? [];
    },
  });

  const name = profile?.full_name?.split(" ")[0] ?? "there";

  return (
    <DashboardShell
      title={`Welcome back, ${name} 👋`}
      subtitle="Find a home you can trust — verified listings, honest reviews."
    >
      {/* Search */}
      <div className="rounded-3xl border border-border bg-card p-2 shadow-soft">
        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          <div className="flex flex-1 items-center gap-3 px-4">
            <Search className="h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search by city, area, or property type..."
              className="border-0 shadow-none focus-visible:ring-0"
            />
          </div>
          <Button size="lg" className="h-12 rounded-2xl px-6">Search</Button>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Saved properties" value="0" icon={Heart} />
        <StatCard label="Active searches" value="1" icon={Search} accent="accent" />
        <StatCard label="Notifications" value="0" icon={Bell} accent="success" />
        <StatCard label="Verified reviews" value="12" icon={BadgeCheck} />
      </div>

      {/* Featured properties */}
      <section className="mt-12">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold">Featured homes</h2>
            <p className="text-sm text-muted-foreground">Hand-picked verified listings.</p>
          </div>
          <Button variant="ghost" size="sm">View all</Button>
        </div>

        {properties && properties.length > 0 ? (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((p) => (
              <PropertyCard key={p.id} p={p} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No listings yet"
            desc="Verified landlords are joining daily. Check back soon or set an alert."
          />
        )}
      </section>

      {/* AI section */}
      <section className="mt-12 rounded-3xl border border-border bg-gradient-to-br from-primary/5 via-card to-accent/5 p-8 shadow-soft">
        <div className="flex items-start gap-4">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-xl font-bold">AI Home Assistant</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Tell HomeTruth your budget, family size and must-haves — we'll recommend the
              best liveable homes for you.
            </p>
            <Button className="mt-4 rounded-xl">Get personalized picks</Button>
          </div>
        </div>
      </section>
    </DashboardShell>
  );
}

function PropertyCard({ p }: { p: { id: string; title: string; city: string; state: string; price: number; bedrooms: number; bathrooms: number; images: string[] | null } }) {
  const image = p.images?.[0];
  return (
    <div className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition hover:-translate-y-1 hover:shadow-elegant">
      <div className="aspect-[16/10] w-full overflow-hidden bg-gradient-hero">
        {image && <img src={image} alt={p.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />}
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{p.city}, {p.state}</span>
          <span className="inline-flex items-center gap-1 text-accent"><Star className="h-3 w-3 fill-current" />New</span>
        </div>
        <h4 className="mt-2 font-display text-lg font-semibold">{p.title}</h4>
        <p className="mt-1 text-xs text-muted-foreground">{p.bedrooms} bed · {p.bathrooms} bath</p>
        <div className="mt-4 flex items-end justify-between">
          <p className="font-display text-xl font-bold">₦{Number(p.price).toLocaleString()}</p>
          <Button size="sm" variant="outline" className="rounded-lg">Details</Button>
        </div>
      </div>
    </div>
  );
}

function EmptyState({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="mt-6 rounded-3xl border border-dashed border-border bg-card p-12 text-center">
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}

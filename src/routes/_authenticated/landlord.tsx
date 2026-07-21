import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { DashboardShell, StatCard } from "@/components/dashboard-shell";
import { Button } from "@/components/ui/button";
import { Building2, Eye, Star, MessageSquare, Plus, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/_authenticated/landlord")({
  component: LandlordDashboard,
});

function LandlordDashboard() {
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
    queryKey: ["my-properties"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return [];
      const { data } = await supabase
        .from("properties")
        .select("*")
        .eq("landlord_id", u.user.id)
        .order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  const totalViews = (properties ?? []).reduce((s, p) => s + (p.views ?? 0), 0);
  const name = profile?.full_name?.split(" ")[0] ?? "there";

  return (
    <DashboardShell
      title={`Hi ${name}, welcome home 🏡`}
      subtitle="Manage your listings, reviews and inquiries — all in one place."
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">Your landlord overview</p>
        <Button className="h-11 rounded-xl">
          <Plus className="mr-1.5 h-4 w-4" /> Add property
        </Button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Properties" value={String(properties?.length ?? 0)} icon={Building2} />
        <StatCard label="Total views" value={String(totalViews)} icon={Eye} accent="accent" />
        <StatCard label="Avg rating" value="—" icon={Star} accent="success" />
        <StatCard label="Messages" value="0" icon={MessageSquare} />
      </div>

      <section className="mt-12">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold">Your listings</h2>
            <p className="text-sm text-muted-foreground">Edit, publish or archive properties.</p>
          </div>
        </div>

        {properties && properties.length > 0 ? (
          <div className="mt-6 grid gap-4">
            {properties.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft"
              >
                <div className="flex items-center gap-4">
                  <div className="h-16 w-24 overflow-hidden rounded-xl bg-gradient-hero">
                    {p.images?.[0] && (
                      <img src={p.images[0]} alt="" className="h-full w-full object-cover" />
                    )}
                  </div>
                  <div>
                    <p className="font-display text-lg font-semibold">{p.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {p.city}, {p.state} · ₦{Number(p.price).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-4 w-4" /> {p.views ?? 0}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      p.available ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {p.available ? "Available" : "Unavailable"}
                  </span>
                  <Button size="sm" variant="outline" className="rounded-lg">Edit</Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-3xl border border-dashed border-border bg-card p-12 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary">
              <Building2 className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold">List your first property</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Upload photos, describe amenities and reach thousands of verified tenants.
            </p>
            <Button className="mt-6 h-11 rounded-xl">
              <Plus className="mr-1.5 h-4 w-4" /> Add your first property
            </Button>
          </div>
        )}
      </section>

      <section className="mt-12 rounded-3xl border border-border bg-gradient-to-br from-accent/10 via-card to-primary/5 p-8 shadow-soft">
        <div className="flex items-start gap-4">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent">
            <TrendingUp className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-xl font-bold">AI Price Estimator</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Get fair market rent suggestions for your properties based on comparable listings.
            </p>
            <Button className="mt-4 rounded-xl">Estimate my rent</Button>
          </div>
        </div>
      </section>
    </DashboardShell>
  );
}

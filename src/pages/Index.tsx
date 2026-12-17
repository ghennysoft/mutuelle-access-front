import { useCallback, useEffect, useState } from "react";
import api from "@/lib/axios";
import { HeroSection } from "@/components/dashboard/HeroSection";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { DistributionChart } from "@/components/dashboard/DistributionChart";
import { RecentPaymentsTable } from "@/components/dashboard/RecentPaymentsTable";
import { SkeletonDashboard } from "@/components/dashboard/SkeletonDashboard";
import { ErrorState } from "@/components/dashboard/ErrorState";
import { PackagesSection } from "@/components/dashboard/PackagesSection";

const Index = () => {
  const [user] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  });

  const [dash, setDash] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get("/core/dashboard/");
      setDash(data);
    } catch (e) {
      setError(
        e?.response?.data?.detail ||
          e?.message ||
          "Impossible de charger le tableau de bord"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) return <SkeletonDashboard />;
  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!dash) return <ErrorState message="Aucune donnée reçue" onRetry={load} />;

  return (
    <div className="p-6 space-y-6 mx-auto">
      <h1 className="text-2xl font-bold mb-2">
        Bonjour {user?.first_name} {user?.last_name} ·{" "}
        <span className="capitalize text-muted-foreground">{dash.role}</span>
      </h1>

      <HeroSection role={dash.role} data={dash} />
      <StatsCards role={dash.role} data={dash} />
      {['admin', 'staff'].includes(dash.role) && (
        <PackagesSection packages={dash.packages ?? []} />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <RevenueChart data={dash} />
        <DistributionChart role={dash.role} data={dash} />
      </div>

      <RecentPaymentsTable payments={dash.recent_payments} />
    </div>
  );
};

export default Index;
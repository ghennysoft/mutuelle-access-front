import { Users, Shield, Wallet, TrendingUp, Receipt } from "lucide-react";
import { StatCard } from "./StatCard";
import { fmt } from "@/lib/utils";

export function StatsCards({ role, data }) {
  if (!data) return null;
  const { stats = {}, finances = {}, profile = {} } = data;
  const currency = "CDF";

  const cards = [];

  if (role === "admin" || role === "staff") {
    cards.push(
      { title: "Agents", value: stats.total_agents, icon: Users },
      { title: "Clients", value: stats.total_clients, icon: Shield },
      { title: "Abonnements", value: stats.total_subscriptions, icon: Receipt },
      { title: "CA plateforme", value: fmt(finances.platform_revenue, currency), icon: Wallet }
    );
  } else if (role === "manager") {
    cards.push(
      { title: "Mes agents", value: stats.my_agents, icon: Users },
      { title: "Mes clients", value: stats.my_clients, icon: Shield },
      { title: "Mon solde", value: fmt(profile.solde, currency), icon: Wallet },
      { title: "Commissions gagnées", value: fmt(finances.commissions_earned, currency), icon: TrendingUp }
    );
  } else if (role === "agent") {
    cards.push(
      { title: "Mes clients", value: stats.my_clients, icon: Shield },
      { title: "Mon solde", value: fmt(profile.solde, currency), icon: Wallet },
      { title: "Commissions gagnées", value: fmt(finances.commissions_earned, currency), icon: TrendingUp },
      { title: "Total collecté", value: fmt(finances.total_collected, currency), icon: Receipt }
    );
  } else if (role === "client") {
    cards.push(
      { title: "Mes abonnements", value: stats.my_subscriptions, icon: Shield },
      { title: "Actifs", value: stats.active_subscriptions, icon: Receipt },
      { title: "Total payé", value: fmt(finances.total_paid, currency), icon: Wallet }
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((c, i) => (
        <StatCard key={i} {...c} />
      ))}
    </div>
  );
}
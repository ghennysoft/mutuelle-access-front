import { Card, CardContent } from "@/components/ui/card";
import { fmt } from "@/lib/utils";
import { Wallet, TrendingUp, DollarSign, Users, Receipt } from "lucide-react";

export function FinanceKpis({ role, stats }) {
  if (!stats) return null;
  const items = [];

  console.log({stats})

  if (['admin'].includes(role)) {
    items.push(
      { label: "Depôts du mois",          value: fmt(stats.deposits_month, "CDF"),     icon: DollarSign },
      { label: "CA du mois",              value: fmt(stats.revenue_month, "CDF"),     icon: TrendingUp },
      { label: "Solde système",           value: fmt(stats.solde_total, "CDF"),       icon: Wallet },
      { label: "Commissions totales",     value: fmt(stats.commissions_total, "CDF"), icon: Receipt },     // ←
    );
  } else if (role === 'manager') {
    items.push(
      { label: "Solde (dépôts)",    value: fmt(stats.solde, "CDF"),            icon: Wallet },
      { label: "Commissions",       value: fmt(stats.commission_solde, "CDF"), icon: TrendingUp },
      { label: "Dépôts versés (mois)", value: fmt(stats.deposits_month, "CDF"), icon: DollarSign },
      { label: "Mes agents",        value: stats.agents_count,                  icon: Users },
    );
  } else if (role === 'agent') {
    items.push(
      { label: "Solde (dépôts)",    value: fmt(stats.solde, "CDF"),            icon: Wallet },
      { label: "Commissions",       value: fmt(stats.commissions_total, "CDF"), icon: TrendingUp },
      { label: "Dépôts reçus (mois)", value: fmt(stats.deposits_month, "CDF"), icon: DollarSign },
      { label: "Collecté (mois)",   value: fmt(stats.revenue_month, "CDF"),    icon: Receipt },
    );
  } else if (role === 'client') {
    items.push(
      { label: "Total payé", value: fmt(stats.total_paid, "CDF"), icon: DollarSign },
      { label: "Payé ce mois", value: fmt(stats.paid_month, "CDF"), icon: TrendingUp },
      { label: "Abonnements actifs", value: stats.subscriptions_active, icon: Receipt },
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((it, i) => {
        const Icon = it.icon;
        return (
          <Card key={i} className="bg-gradient-secondary border-0 shadow-green">
            <CardContent className="p-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground truncate">{it.label}</p>
                <p className="text-lg font-bold text-foreground truncate">{it.value ?? "—"}</p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
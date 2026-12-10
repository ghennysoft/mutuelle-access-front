import {
  Card, CardContent, CardDescription, CardHeader, CardTitle,
} from "@/components/ui/card";
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
} from "recharts";
import { fmt } from "@/lib/utils";

const COLORS = [
  "hsl(var(--primary))",
  "hsl(var(--primary-glow))",
  "hsl(142 60% 60%)",
  "hsl(142 40% 70%)",
];

export function DistributionChart({ role, data }) {
  const { title, description, items } = buildData(role, data);
  if (!items?.length) return null;

  return (
    <Card className="bg-gradient-secondary border-0 shadow-green">
      <CardHeader>
        <CardTitle className="text-foreground">{title}</CardTitle>
        <CardDescription className="text-muted-foreground">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={items}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {items.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
              formatter={(v) => [fmt(v, "CDF"), ""]}
            />
            <Legend verticalAlign="bottom" height={36} iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

function buildData(role, data) {
  if (!data) return { title: "", description: "", items: [] };

  if (role === "admin" || role === "staff") {
    const f = data.finances || {};
    return {
      title: "Répartition des flux",
      description: "Détail des commissions et charges",
      items: [
        { name: "Charges (65%)", value: Number(f.charges || 0) },
        { name: "Plateforme (20%)", value: Number(f.platform_revenue || 0) },
        { name: "Agents (12%)", value: Number(f.agent_commissions || 0) },
        { name: "Managers (3%)", value: Number(f.manager_commissions || 0) },
      ].filter((i) => i.value > 0),
    };
  }

  if (role === "manager" || role === "agent") {
    const f = data.finances || {};
    const commission = Number(f.commissions_earned || 0);
    const handled =
      Number(role === "manager" ? f.total_handled : f.total_collected) || 0;
    const other = Math.max(0, handled - commission);
    return {
      title: "Activité financière",
      description: "Commissions vs volume traité",
      items: [
        { name: "Commissions", value: commission },
        { name: "Autres flux", value: other },
      ].filter((i) => i.value > 0),
    };
  }

  if (role === "client") {
    const s = data.stats || {};
    const total = Number(s.my_subscriptions || 0);
    const active = Number(s.active_subscriptions || 0);
    return {
      title: "Mes abonnements",
      description: "Actifs / inactifs",
      items: [
        { name: "Actifs", value: active },
        { name: "Inactifs", value: Math.max(0, total - active) },
      ].filter((i) => i.value > 0),
    };
  }

  return { title: "Répartition", description: "", items: [] };
}
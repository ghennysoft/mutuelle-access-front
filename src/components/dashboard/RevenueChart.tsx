import {
  Card, CardContent, CardDescription, CardHeader, CardTitle,
} from "@/components/ui/card";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { fmt } from "@/lib/utils";

export function RevenueChart({ data }) {
  const trend = data?.finances?.trend;
  if (!trend?.length) return null;

  const formatted = trend.map((t) => ({
    ...t,
    month: new Date(t.month).toLocaleDateString("fr-FR", {
      month: "short",
      year: "2-digit",
    }),
  }));

  return (
    <Card className="col-span-1 lg:col-span-2 bg-gradient-secondary border-0 shadow-green">
      <CardHeader>
        <CardTitle className="text-foreground">Évolution des paiements</CardTitle>
        <CardDescription className="text-muted-foreground">
          Volume et commissions par mois
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={formatted}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="month" tick={{ fill: "hsl(var(--muted-foreground))" }} />
            <YAxis
              tick={{ fill: "hsl(var(--muted-foreground))" }}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
              formatter={(v) => fmt(v, "CDF")}
            />
            <Line
              type="monotone"
              dataKey="total"
              stroke="hsl(var(--primary))"
              strokeWidth={3}
              dot={{ fill: "hsl(var(--primary))", r: 5 }}
              name="Total"
            />
            <Line
              type="monotone"
              dataKey="commissions"
              stroke="hsl(var(--muted-foreground))"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: "hsl(var(--muted-foreground))", r: 4 }}
              name="Commissions"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
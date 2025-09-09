import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { month: "Jan", revenus: 85000, objectif: 80000 },
  { month: "Fév", revenus: 92000, objectif: 85000 },
  { month: "Mar", revenus: 88000, objectif: 90000 },
  { month: "Avr", revenus: 105000, objectif: 95000 },
  { month: "Mai", revenus: 118000, objectif: 100000 },
  { month: "Jun", revenus: 125400, objectif: 110000 },
];

export function RevenueChart() {
  return (
    <Card className="col-span-1 lg:col-span-2 bg-gradient-secondary border-0 shadow-green">
      <CardHeader>
        <CardTitle className="text-foreground">Évolution du chiffre d'affaires</CardTitle>
        <CardDescription className="text-muted-foreground">
          Comparaison revenus vs objectifs sur 6 mois
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="month" 
              tick={{ fill: "hsl(var(--muted-foreground))" }}
            />
            <YAxis 
              tick={{ fill: "hsl(var(--muted-foreground))" }}
              tickFormatter={(value) => `€${value/1000}k`}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px"
              }}
              formatter={(value: number) => [`€${value.toLocaleString()}`, ""]}
            />
            <Line 
              type="monotone" 
              dataKey="revenus" 
              stroke="hsl(var(--primary))" 
              strokeWidth={3}
              dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 6 }}
              name="Revenus"
            />
            <Line 
              type="monotone" 
              dataKey="objectif" 
              stroke="hsl(var(--muted-foreground))" 
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: "hsl(var(--muted-foreground))", strokeWidth: 2, r: 4 }}
              name="Objectif"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
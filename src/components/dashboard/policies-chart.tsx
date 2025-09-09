import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

const data = [
  { name: "Auto", value: 1250, color: "hsl(var(--primary))" },
  { name: "Habitation", value: 980, color: "hsl(var(--primary-glow))" },
  { name: "Santé", value: 750, color: "hsl(142 60% 60%)" },
  { name: "Vie", value: 620, color: "hsl(142 40% 70%)" },
  { name: "Professionnelle", value: 721, color: "hsl(142 30% 80%)" },
];

export function PoliciesChart() {
  return (
    <Card className="bg-gradient-secondary border-0 shadow-green">
      <CardHeader>
        <CardTitle className="text-foreground">Répartition des polices</CardTitle>
        <CardDescription className="text-muted-foreground">
          Par type d'assurance
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px"
              }}
              formatter={(value: number) => [value.toLocaleString(), "Polices"]}
            />
            <Legend 
              verticalAlign="bottom"
              height={36}
              iconType="circle"
              wrapperStyle={{ color: "hsl(var(--foreground))" }}
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
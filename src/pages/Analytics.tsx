import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, BarChart3, PieChart, Users, DollarSign, Target, AlertTriangle, Calendar, Filter } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell, BarChart, Bar } from "recharts";

const revenueData = [
  { month: "Juil", revenue: 45000, target: 50000 },
  { month: "Août", revenue: 52000, target: 55000 },
  { month: "Sep", revenue: 48000, target: 52000 },
  { month: "Oct", revenue: 61000, target: 58000 },
  { month: "Nov", revenue: 55000, target: 60000 },
  { month: "Déc", revenue: 67000, target: 65000 },
  { month: "Jan", revenue: 58000, target: 62000 }
];

const conversionData = [
  { source: "Site web", leads: 120, conversions: 18, rate: 15 },
  { source: "Recommandations", leads: 85, conversions: 34, rate: 40 },
  { source: "Publicité", leads: 200, conversions: 24, rate: 12 },
  { source: "Salons", leads: 65, conversions: 13, rate: 20 },
  { source: "Partenaires", leads: 95, conversions: 28, rate: 29.5 }
];

const productData = [
  { name: "Auto", value: 35, color: "#22c55e" },
  { name: "Habitation", value: 28, color: "#3b82f6" },
  { name: "Santé", value: 20, color: "#f59e0b" },
  { name: "Vie", value: 12, color: "#8b5cf6" },
  { name: "Pro", value: 5, color: "#ef4444" }
];

const claimsData = [
  { month: "Juil", sinistres: 12, cout: 35000 },
  { month: "Août", sinistres: 15, cout: 42000 },
  { month: "Sep", sinistres: 8, cout: 28000 },
  { month: "Oct", sinistres: 18, cout: 55000 },
  { month: "Nov", sinistres: 11, cout: 38000 },
  { month: "Déc", sinistres: 14, cout: 45000 },
  { month: "Jan", sinistres: 9, cout: 32000 }
];

export default function Analytics() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analyses avancées</h1>
          <p className="text-muted-foreground">Tableau de bord analytique et insights métier</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-primary/20 hover:bg-primary/5">
            <Calendar className="w-4 h-4 mr-2" />
            Période
          </Button>
          <Button variant="outline" className="border-primary/20 hover:bg-primary/5">
            <Filter className="w-4 h-4 mr-2" />
            Filtres
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Croissance CA</p>
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-bold text-primary">+12.5%</span>
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </div>
              </div>
              <BarChart3 className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Taux conversion</p>
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-bold text-primary">23.2%</span>
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </div>
              </div>
              <Target className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Coût sinistres</p>
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-bold text-primary">-8.3%</span>
                  <TrendingDown className="w-4 h-4 text-green-600" />
                </div>
              </div>
              <AlertTriangle className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">NPS Score</p>
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-bold text-primary">74</span>
                  <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">
                    Excellent
                  </Badge>
                </div>
              </div>
              <Users className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardHeader>
            <CardTitle className="text-foreground">Évolution du chiffre d'affaires</CardTitle>
            <CardDescription className="text-muted-foreground">
              Comparaison objectifs vs réalisé (7 derniers mois)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="month" className="text-muted-foreground" />
                <YAxis className="text-muted-foreground" />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3}
                  name="Réalisé"
                />
                <Line 
                  type="monotone" 
                  dataKey="target" 
                  stroke="hsl(var(--muted-foreground))" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Objectif"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Product Distribution */}
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardHeader>
            <CardTitle className="text-foreground">Répartition par produit</CardTitle>
            <CardDescription className="text-muted-foreground">
              Pourcentage des ventes par type d'assurance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPieChart>
                <Pie
                  data={productData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                >
                  {productData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </RechartsPieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {productData.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-sm text-muted-foreground">
                    {item.name}: {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Conversion by Source */}
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardHeader>
            <CardTitle className="text-foreground">Performance par source</CardTitle>
            <CardDescription className="text-muted-foreground">
              Taux de conversion des leads par canal
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {conversionData.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-background">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-8 bg-gradient-primary rounded-full"></div>
                    <div>
                      <div className="font-medium text-foreground">{item.source}</div>
                      <div className="text-sm text-muted-foreground">
                        {item.leads} leads • {item.conversions} conversions
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary">{item.rate}%</div>
                    <div className="w-20 bg-muted rounded-full h-2">
                      <div 
                        className="bg-gradient-primary h-2 rounded-full" 
                        style={{ width: `${Math.min(item.rate * 2, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Claims Evolution */}
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardHeader>
            <CardTitle className="text-foreground">Évolution des sinistres</CardTitle>
            <CardDescription className="text-muted-foreground">
              Nombre et coût des sinistres (7 derniers mois)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={claimsData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="month" className="text-muted-foreground" />
                <YAxis className="text-muted-foreground" />
                <Bar dataKey="sinistres" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">87</div>
                <div className="text-sm text-muted-foregreen">Total sinistres</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">275K€</div>
                <div className="text-sm text-muted-foreground">Coût total</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
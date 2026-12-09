import { ArrowUpIcon, ArrowDownIcon, Users, Shield, AlertTriangle, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";


export function StatsCards({dashboard}) {
  console.log({dashboard})
  const stats = [
    {
      title: "Clients actifs",
      value: dashboard['agents']?.length,
      change: "+12.5%",
      trend: "up",
      icon: Users,
      description: "vs mois dernier"
    },
    {
      title: "Clients",
      value: dashboard['clients']?.length,
      change: "+8.3%",
      trend: "up",
      icon: Shield,
      description: "Total des contrats"
    },
    {
      title: "Paiements",
      value: dashboard['payments']?.length,
      change: dashboard['payments']?.length,
      trend: "down",
      icon: AlertTriangle,
      description: "En traitement"
    },
    // {
    //   title: "CA du mois",
    //   value: `${dashboard['payments']?.length} Fc`,
    //   change: "+22.1%",
    //   trend: "up",
    //   icon: DollarSign,
    //   description: "Objectif atteint"
    // }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        const TrendIcon = stat.trend === "up" ? ArrowUpIcon : ArrowDownIcon;
        
        return (
          <Card key={index} className="relative overflow-hidden bg-gradient-secondary border-0 shadow-green hover:shadow-glow transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              {/* <div className="flex items-center text-sm">
                <TrendIcon className={`w-4 h-4 mr-1 ${
                  stat.trend === "up" ? "text-primary" : "text-destructive"
                }`} />
                <span className={`font-medium ${
                  stat.trend === "up" ? "text-primary" : "text-destructive"
                }`}>
                  {stat.change}
                </span>
                <span className="text-muted-foreground ml-1">
                  {stat.description}
                </span>
              </div> */}
            </CardContent>
            
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
          </Card>
        );
      })}
    </div>
  );
}
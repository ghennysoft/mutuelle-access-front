import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Shield, AlertTriangle, Phone, FileText } from "lucide-react";

const activities = [
  {
    id: 1,
    type: "policy",
    title: "Nouvelle police souscrite",
    description: "Police auto pour M. Martin",
    time: "Il y a 2h",
    icon: Shield,
    status: "success"
  },
  {
    id: 2,
    type: "claim",
    title: "Sinistre déclaré",
    description: "Dégât des eaux - Mme Durand",
    time: "Il y a 4h",
    icon: AlertTriangle,
    status: "warning"
  },
  {
    id: 3,
    type: "lead",
    title: "Nouveau prospect",
    description: "Demande de devis habitation",
    time: "Il y a 6h",
    icon: Phone,
    status: "info"
  },
  {
    id: 4,
    type: "document",
    title: "Document signé",
    description: "Avenant police vie - M. Leroy",
    time: "Il y a 1j",
    icon: FileText,
    status: "success"
  },
  {
    id: 5,
    type: "claim",
    title: "Sinistre traité",
    description: "Remboursement effectué",
    time: "Il y a 2j",
    icon: AlertTriangle,
    status: "success"
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "success": return "bg-primary/10 text-primary border-primary/20";
    case "warning": return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "info": return "bg-blue-100 text-blue-800 border-blue-200";
    default: return "bg-muted text-muted-foreground";
  }
};

export function RecentActivities() {
  return (
    <Card className="bg-gradient-secondary border-0 shadow-green">
      <CardHeader>
        <CardTitle className="text-foreground">Activités récentes</CardTitle>
        <CardDescription className="text-muted-foreground">
          Dernières actions dans le système
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const Icon = activity.icon;
            return (
              <div key={activity.id} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-accent/50 transition-colors duration-200">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground truncate">
                      {activity.title}
                    </p>
                    <Badge variant="outline" className={getStatusColor(activity.status)}>
                      {activity.status === "success" && "Terminé"}
                      {activity.status === "warning" && "En cours"}
                      {activity.status === "info" && "Nouveau"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {activity.description}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {activity.time}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
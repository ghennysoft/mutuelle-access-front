import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Edit, Shield, Calendar, DollarSign, User, FileText, AlertTriangle } from "lucide-react";

// Mock data - normally from API
const policyData = {
  id: "POL-001",
  numero: "AUTO-2024-001",
  client: "Martin Dubois",
  clientId: "CL-001",
  type: "Auto",
  prime: "1,250€",
  statut: "Active",
  debut: "2024-01-01",
  fin: "2024-12-31",
  coverage: "Tous risques",
  franchise: "500€",
  plafond: "50,000€",
  vehicule: {
    marque: "Renault",
    modele: "Clio V",
    immatriculation: "AB-123-CD",
    annee: "2022",
    valeur: "18,000€"
  },
  agent: "Sophie Martin",
  dateCreation: "2023-12-15",
  derniereModification: "2024-01-01",
  notes: "Police standard avec extension bris de glace incluse."
};

const policyHistory = [
  {
    date: "2024-01-01",
    action: "Activation de la police",
    details: "Police activée avec succès",
    agent: "Sophie Martin"
  },
  {
    date: "2023-12-20",
    action: "Validation du dossier",
    details: "Tous les documents validés",
    agent: "Sophie Martin"
  },
  {
    date: "2023-12-15",
    action: "Création de la police",
    details: "Police créée pour le client Martin Dubois",
    agent: "Sophie Martin"
  }
];

export default function PolicyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-primary/10 text-primary border-primary/20";
      case "En attente": return "bg-amber-100 text-amber-800 border-amber-200";
      case "Expirée": return "bg-red-100 text-red-800 border-red-200";
      case "Suspendue": return "bg-gray-100 text-gray-800 border-gray-200";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Auto": return "bg-blue-100 text-blue-800 border-blue-200";
      case "Habitation": return "bg-green-100 text-green-800 border-green-200";
      case "Vie": return "bg-purple-100 text-purple-800 border-purple-200";
      case "Santé": return "bg-pink-100 text-pink-800 border-pink-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => navigate("/policies")}
            className="border-primary/20 hover:bg-primary/5"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Police {policyData.numero}
            </h1>
            <p className="text-muted-foreground">
              Client: {policyData.client} • Type: {policyData.type}
            </p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button 
            variant="outline"
            onClick={() => navigate(`/clients/${policyData.clientId}`)}
            className="border-primary/20 hover:bg-primary/5"
          >
            <User className="w-4 h-4 mr-2" />
            Voir client
          </Button>
          <Button 
            onClick={() => navigate(`/policies/${id}/edit`)}
            className="bg-gradient-primary shadow-green hover:shadow-glow"
          >
            <Edit className="w-4 h-4 mr-2" />
            Modifier
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Informations principales */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-primary" />
                <span>Détails de la police</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Type de police</label>
                    <div className="mt-1">
                      <Badge variant="outline" className={getTypeColor(policyData.type)}>
                        {policyData.type}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Statut</label>
                    <div className="mt-1">
                      <Badge variant="outline" className={getStatusColor(policyData.statut)}>
                        {policyData.statut}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Prime annuelle</label>
                    <p className="text-lg font-semibold text-foreground">{policyData.prime}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Franchise</label>
                    <p className="text-foreground">{policyData.franchise}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Période de couverture</label>
                    <p className="text-foreground">
                      Du {new Date(policyData.debut).toLocaleDateString('fr-FR')} au {new Date(policyData.fin).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Couverture</label>
                    <p className="text-foreground">{policyData.coverage}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Plafond</label>
                    <p className="text-foreground">{policyData.plafond}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Agent responsable</label>
                    <p className="text-foreground">{policyData.agent}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Véhicule (pour assurance auto) */}
          {policyData.type === "Auto" && (
            <Card className="bg-gradient-secondary border-0 shadow-green">
              <CardHeader>
                <CardTitle>Véhicule assuré</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Marque</label>
                    <p className="text-foreground">{policyData.vehicule.marque}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Modèle</label>
                    <p className="text-foreground">{policyData.vehicule.modele}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Immatriculation</label>
                    <p className="text-foreground">{policyData.vehicule.immatriculation}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Année</label>
                    <p className="text-foreground">{policyData.vehicule.annee}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="text-sm font-medium text-muted-foreground">Valeur déclarée</label>
                  <p className="text-lg font-semibold text-foreground">{policyData.vehicule.valeur}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Historique */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-primary" />
                <span>Historique de la police</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {policyHistory.map((entry, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-background/50">
                    <Calendar className="w-4 h-4 text-primary mt-1" />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-foreground">{entry.action}</p>
                          <p className="text-sm text-muted-foreground">{entry.details}</p>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {new Date(entry.date).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Par {entry.agent}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar droite */}
        <div className="space-y-6">
          {/* Informations rapides */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="text-lg">Informations rapides</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <DollarSign className="w-4 h-4 text-primary" />
                <div>
                  <p className="text-sm font-medium">Prime mensuelle</p>
                  <p className="text-sm text-muted-foreground">104€</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="w-4 h-4 text-primary" />
                <div>
                  <p className="text-sm font-medium">Prochaine échéance</p>
                  <p className="text-sm text-muted-foreground">15 janvier 2025</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <div>
                  <p className="text-sm font-medium">Renouvellement</p>
                  <p className="text-sm text-muted-foreground">Dans 2 mois</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle>Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{policyData.notes}</p>
            </CardContent>
          </Card>

          {/* Actions rapides */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle>Actions rapides</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start border-primary/20 hover:bg-primary/5">
                <FileText className="w-4 h-4 mr-2" />
                Générer attestation
              </Button>
              <Button variant="outline" className="w-full justify-start border-primary/20 hover:bg-primary/5">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Déclarer sinistre
              </Button>
              <Button variant="outline" className="w-full justify-start border-primary/20 hover:bg-primary/5">
                <Calendar className="w-4 h-4 mr-2" />
                Programmer rappel
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
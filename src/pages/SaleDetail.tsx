import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowLeft, DollarSign, Calendar, User, Package, CreditCard, FileText } from "lucide-react";

const salesData = {
  "VTE-001": {
    id: "VTE-001",
    client: "Martin Dubois",
    produit: "Assurance Auto Premium",
    montant: "1,250€",
    commission: "125€",
    commercial: "Sophie Commercial",
    statut: "Finalisée",
    dateVente: "2024-01-25",
    dateEcheance: "2024-02-25",
    methode: "Virement",
    details: {
      email: "martin.dubois@email.com",
      telephone: "06 12 34 56 78",
      adresse: "15 Rue de la République, 75001 Paris",
      numeroPolice: "POL-2024-001",
      franchise: "500€",
      dureeContrat: "12 mois",
      modalitePaiement: "Mensuel"
    }
  }
};

export default function SaleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const sale = salesData[id as keyof typeof salesData];

  if (!sale) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Vente non trouvée</h1>
        <Button onClick={() => navigate("/sales")}>Retour aux ventes</Button>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Finalisée": return "bg-primary/10 text-primary border-primary/20";
      case "En cours": return "bg-blue-100 text-blue-800 border-blue-200";
      case "En attente paiement": return "bg-amber-100 text-amber-800 border-amber-200";
      case "Proposition envoyée": return "bg-purple-100 text-purple-800 border-purple-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={() => navigate("/sales")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Détail de la vente</h1>
            <p className="text-muted-foreground">Référence: {sale.id}</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={() => navigate(`/invoice/${sale.id}`)}>
            <FileText className="w-4 h-4 mr-2" />
            Voir facture
          </Button>
          <Button className="bg-gradient-primary">
            Modifier
          </Button>
        </div>
      </div>

      {/* Status and Basic Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <DollarSign className="w-8 h-8 text-primary" />
              <div>
                <div className="text-2xl font-bold text-primary">{sale.montant}</div>
                <p className="text-sm text-muted-foreground">Montant total</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <Calendar className="w-8 h-8 text-green-600" />
              <div>
                <div className="text-lg font-semibold text-foreground">
                  {new Date(sale.dateVente).toLocaleDateString('fr-FR')}
                </div>
                <p className="text-sm text-muted-foreground">Date de vente</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <Badge variant="outline" className={getStatusColor(sale.statut)}>
                  {sale.statut}
                </Badge>
                <p className="text-sm text-muted-foreground mt-1">Statut</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Client Information */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <User className="w-5 h-5" />
            <span>Informations client</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-4">
            <Avatar className="w-12 h-12">
              <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                {sale.client.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-lg font-semibold text-foreground">{sale.client}</h3>
              <p className="text-muted-foreground">{sale.details.email}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
            <div>
              <p className="text-sm text-muted-foreground">Téléphone</p>
              <p className="font-medium text-foreground">{sale.details.telephone}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Adresse</p>
              <p className="font-medium text-foreground">{sale.details.adresse}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Product Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Package className="w-5 h-5" />
              <span>Détails du produit</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Produit</p>
              <p className="font-semibold text-foreground">{sale.produit}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Numéro de police</p>
              <p className="font-medium text-foreground">{sale.details.numeroPolice}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Franchise</p>
              <p className="font-medium text-foreground">{sale.details.franchise}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Durée du contrat</p>
              <p className="font-medium text-foreground">{sale.details.dureeContrat}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CreditCard className="w-5 h-5" />
              <span>Informations financières</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Montant total</p>
              <p className="text-xl font-bold text-primary">{sale.montant}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Commission</p>
              <p className="font-semibold text-green-600">{sale.commission}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Méthode de paiement</p>
              <p className="font-medium text-foreground">{sale.methode}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Modalité</p>
              <p className="font-medium text-foreground">{sale.details.modalitePaiement}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Date d'échéance</p>
              <p className="font-medium text-foreground">
                {new Date(sale.dateEcheance).toLocaleDateString('fr-FR')}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Commercial Information */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle>Commercial responsable</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <Avatar className="w-10 h-10">
              <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                {sale.commercial.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-foreground">{sale.commercial}</p>
              <p className="text-muted-foreground">Commercial senior</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
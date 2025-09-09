import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Download, Printer, Mail, Shield } from "lucide-react";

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

export default function Invoice() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const sale = salesData[id as keyof typeof salesData];

  if (!sale) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Facture non trouvée</h1>
        <Button onClick={() => navigate("/sales")}>Retour aux ventes</Button>
      </div>
    );
  }

  const tva = parseFloat(sale.montant.replace(/[€,]/g, '')) * 0.2;
  const htAmount = parseFloat(sale.montant.replace(/[€,]/g, '')) - tva;

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={() => navigate("/sales")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Facture</h1>
            <p className="text-muted-foreground">N° FACT-{sale.id}</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Télécharger
          </Button>
          <Button variant="outline">
            <Printer className="w-4 h-4 mr-2" />
            Imprimer
          </Button>
          <Button variant="outline">
            <Mail className="w-4 h-4 mr-2" />
            Envoyer
          </Button>
        </div>
      </div>

      {/* Invoice Content */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardContent className="p-8">
          {/* Invoice Header */}
          <div className="flex justify-between items-start mb-8">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Shield className="w-8 h-8 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">AssureCRM</h2>
                <p className="text-muted-foreground">Solutions d'assurance</p>
                <p className="text-sm text-muted-foreground mt-2">
                  123 Avenue des Assurances<br/>
                  75001 Paris, France<br/>
                  Tél: 01 23 45 67 89
                </p>
              </div>
            </div>
            <div className="text-right">
              <h3 className="text-xl font-bold text-foreground mb-2">FACTURE</h3>
              <p className="text-muted-foreground">N° FACT-{sale.id}</p>
              <p className="text-muted-foreground">
                Date: {new Date(sale.dateVente).toLocaleDateString('fr-FR')}
              </p>
              <p className="text-muted-foreground">
                Échéance: {new Date(sale.dateEcheance).toLocaleDateString('fr-FR')}
              </p>
            </div>
          </div>

          {/* Client Info */}
          <div className="mb-8">
            <h4 className="font-semibold text-foreground mb-2">Facturé à:</h4>
            <div className="bg-background p-4 rounded-lg">
              <p className="font-medium text-foreground">{sale.client}</p>
              <p className="text-muted-foreground">{sale.details.adresse}</p>
              <p className="text-muted-foreground">{sale.details.email}</p>
              <p className="text-muted-foreground">{sale.details.telephone}</p>
            </div>
          </div>

          {/* Invoice Details */}
          <div className="mb-8">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 text-foreground">Description</th>
                  <th className="text-right py-2 text-foreground">Police N°</th>
                  <th className="text-right py-2 text-foreground">Durée</th>
                  <th className="text-right py-2 text-foreground">Montant HT</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-4 text-foreground">{sale.produit}</td>
                  <td className="text-right py-4 text-muted-foreground">{sale.details.numeroPolice}</td>
                  <td className="text-right py-4 text-muted-foreground">{sale.details.dureeContrat}</td>
                  <td className="text-right py-4 font-medium text-foreground">
                    {htAmount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end">
            <div className="w-80">
              <div className="space-y-2">
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">Sous-total HT:</span>
                  <span className="font-medium text-foreground">
                    {htAmount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">TVA (20%):</span>
                  <span className="font-medium text-foreground">
                    {tva.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
                  </span>
                </div>
                <div className="flex justify-between py-2 border-t border-b border-border">
                  <span className="font-semibold text-foreground">Total TTC:</span>
                  <span className="font-bold text-xl text-primary">{sale.montant}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Info */}
          <div className="mt-8 pt-6 border-t border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Informations de paiement:</h4>
                <p className="text-muted-foreground">Méthode: {sale.methode}</p>
                <p className="text-muted-foreground">Modalité: {sale.details.modalitePaiement}</p>
                <p className="text-muted-foreground">Statut: {sale.statut}</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Commercial:</h4>
                <p className="text-muted-foreground">{sale.commercial}</p>
                <p className="text-muted-foreground">Commission: {sale.commission}</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-border text-center">
            <p className="text-xs text-muted-foreground">
              AssureCRM - SIRET: 123 456 789 00012 - APE: 6622Z<br/>
              TVA intracommunautaire: FR12345678901<br/>
              Merci de votre confiance
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
import { useParams, Link } from "react-router-dom"
import { ArrowLeft, Edit, FileText, Phone, Mail, Calendar, Euro, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

// Mock data - dans une vraie app, ceci viendrait d'une API
const mockClaim = {
  id: "CLM-2024-001",
  client: "Jean Dupont",
  email: "jean.dupont@email.com",
  phone: "+33 1 23 45 67 89",
  policyNumber: "POL-2024-001",
  type: "Auto",
  status: "En cours",
  priority: "Haute",
  amount: 5000,
  dateIncident: "2024-01-15",
  dateDeclaration: "2024-01-16",
  description: "Accident de voiture impliquant un autre véhicule sur l'autoroute A6. Dégâts importants à l'avant du véhicule. Expertise en cours.",
  documents: [
    "Constat amiable",
    "Photos du véhicule",
    "Devis réparation",
    "Rapport de police"
  ],
  timeline: [
    { date: "2024-01-16", event: "Déclaration du sinistre", status: "Terminé" },
    { date: "2024-01-17", event: "Première analyse", status: "Terminé" },
    { date: "2024-01-18", event: "Expertise programmée", status: "En cours" },
    { date: "2024-01-20", event: "Décision finale", status: "En attente" }
  ]
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "En attente": return "bg-yellow-100 text-yellow-800 border-yellow-200"
    case "En cours": return "bg-blue-100 text-blue-800 border-blue-200"
    case "Approuvé": return "bg-green-100 text-green-800 border-green-200"
    case "Rejeté": return "bg-red-100 text-red-800 border-red-200"
    default: return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "Haute": return "bg-red-100 text-red-800 border-red-200"
    case "Moyenne": return "bg-yellow-100 text-yellow-800 border-yellow-200"
    case "Basse": return "bg-green-100 text-green-800 border-green-200"
    default: return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

export default function ClaimDetail() {
  const { id } = useParams()

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/claims">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Sinistre {mockClaim.id}</h1>
            <p className="text-muted-foreground">Détails du sinistre et suivi</p>
          </div>
        </div>
        <Link to={`/claims/${id}/edit`}>
          <Button>
            <Edit className="w-4 h-4 mr-2" />
            Modifier
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Informations générales</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Type</label>
                  <p className="font-medium">{mockClaim.type}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Police</label>
                  <p className="font-medium">{mockClaim.policyNumber}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Date d'incident</label>
                  <p className="font-medium flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {new Date(mockClaim.dateIncident).toLocaleDateString('fr-FR')}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Montant réclamé</label>
                  <p className="font-medium flex items-center gap-2">
                    <Euro className="w-4 h-4" />
                    {mockClaim.amount.toLocaleString('fr-FR')} €
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Statut</label>
                  <div className="mt-1">
                    <Badge className={getStatusColor(mockClaim.status)}>
                      {mockClaim.status}
                    </Badge>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Priorité</label>
                  <div className="mt-1">
                    <Badge className={getPriorityColor(mockClaim.priority)}>
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      {mockClaim.priority}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed">{mockClaim.description}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {mockClaim.documents.map((doc, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{doc}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Contact client</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium">{mockClaim.client}</h4>
                <div className="space-y-2 mt-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="w-4 h-4" />
                    {mockClaim.email}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="w-4 h-4" />
                    {mockClaim.phone}
                  </div>
                </div>
              </div>
              <Separator />
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full">
                  <Phone className="w-4 h-4 mr-2" />
                  Appeler
                </Button>
                <Button variant="outline" size="sm" className="w-full">
                  <Mail className="w-4 h-4 mr-2" />
                  Envoyer un email
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Chronologie</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockClaim.timeline.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className={`w-3 h-3 rounded-full mt-1 ${
                      item.status === "Terminé" ? "bg-green-500" : 
                      item.status === "En cours" ? "bg-blue-500" : "bg-gray-300"
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.event}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(item.date).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
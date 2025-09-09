import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, AlertTriangle, Clock, CheckCircle, XCircle, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const claims = [
  {
    id: "SIN-001",
    client: "Martin Dubois",
    police: "AUTO-2024-001",
    type: "Accident",
    description: "Collision arrière",
    montant: "3,500€",
    statut: "En cours",
    priorite: "Haute",
    dateDeclaration: "2024-01-20",
    expert: "Jean Expert"
  },
  {
    id: "SIN-002",
    client: "Sophie Leroy",
    police: "HAB-2024-002",
    type: "Dégât des eaux",
    description: "Fuite canalisation",
    montant: "1,200€",
    statut: "Approuvé",
    priorite: "Moyenne",
    dateDeclaration: "2024-01-18",
    expert: "Marie Expertises"
  },
  {
    id: "SIN-003",
    client: "Claire Bernard",
    police: "SAN-2024-004",
    type: "Hospitalisation",
    description: "Chirurgie programmée",
    montant: "8,750€",
    statut: "Traité",
    priorite: "Haute",
    dateDeclaration: "2024-01-15",
    expert: "Dr. Validation"
  },
  {
    id: "SIN-004",
    client: "Jean Moreau",
    police: "VIE-2024-003",
    type: "Invalidité",
    description: "Accident du travail",
    montant: "25,000€",
    statut: "En évaluation",
    priorite: "Très haute",
    dateDeclaration: "2024-01-22",
    expert: "Cabinet Expertise"
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "En cours": return "bg-blue-100 text-blue-800 border-blue-200";
    case "Approuvé": return "bg-primary/10 text-primary border-primary/20";
    case "Traité": return "bg-green-100 text-green-800 border-green-200";
    case "En évaluation": return "bg-amber-100 text-amber-800 border-amber-200";
    case "Rejeté": return "bg-red-100 text-red-800 border-red-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "Très haute": return "bg-red-100 text-red-800 border-red-200";
    case "Haute": return "bg-orange-100 text-orange-800 border-orange-200";
    case "Moyenne": return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "Basse": return "bg-gray-100 text-gray-800 border-gray-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export default function Claims() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredClaims = claims.filter(claim =>
    claim.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
    claim.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    claim.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestion des sinistres</h1>
          <p className="text-muted-foreground">Suivez et gérez les déclarations de sinistres</p>
        </div>
        <Link to="/claims/add">
          <Button className="bg-gradient-primary shadow-green hover:shadow-glow">
            <Plus className="w-4 h-4 mr-2" />
            Nouveau sinistre
          </Button>
        </Link>
      </div>

      {/* Search and Filters */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardContent className="p-6">
          <div className="flex gap-4 items-center">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Rechercher un sinistre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-background"
              />
            </div>
            <Button variant="outline" className="border-primary/20 hover:bg-primary/5">
              <Filter className="w-4 h-4 mr-2" />
              Filtres
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-primary" />
              <div>
                <div className="text-2xl font-bold text-primary">{claims.length}</div>
                <p className="text-sm text-muted-foreground">Total sinistres</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <div>
                <div className="text-2xl font-bold text-primary">
                  {claims.filter(c => c.statut === "En cours").length}
                </div>
                <p className="text-sm text-muted-foreground">En cours</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <div>
                <div className="text-2xl font-bold text-primary">
                  {claims.filter(c => c.statut === "Traité").length}
                </div>
                <p className="text-sm text-muted-foreground">Traités</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <XCircle className="w-5 h-5 text-amber-600" />
              <div>
                <div className="text-2xl font-bold text-primary">
                  {claims.filter(c => c.statut === "En évaluation").length}
                </div>
                <p className="text-sm text-muted-foreground">En évaluation</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <div>
                <div className="text-2xl font-bold text-primary">38,450€</div>
                <p className="text-sm text-muted-foreground">Montant total</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Claims Table */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle className="text-foreground">Liste des sinistres</CardTitle>
          <CardDescription className="text-muted-foreground">
            {filteredClaims.length} sinistre(s) trouvé(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Référence</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Montant</TableHead>
                <TableHead>Priorité</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Expert</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClaims.map((claim) => (
                <TableRow key={claim.id} className="hover:bg-accent/50">
                  <TableCell>
                    <div className="font-medium text-foreground">{claim.id}</div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(claim.dateDeclaration).toLocaleDateString('fr-FR')}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium text-foreground">{claim.client}</div>
                    <div className="text-sm text-muted-foreground">{claim.police}</div>
                  </TableCell>
                  <TableCell className="font-medium text-foreground">
                    {claim.type}
                  </TableCell>
                  <TableCell className="text-muted-foreground max-w-xs truncate">
                    {claim.description}
                  </TableCell>
                  <TableCell className="font-medium text-foreground">
                    {claim.montant}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getPriorityColor(claim.priorite)}>
                      {claim.priorite}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(claim.statut)}>
                      {claim.statut}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {claim.expert}
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Link to={`/claims/${claim.id}`}>
                        <Button variant="outline" size="sm" className="hover:bg-primary/5">
                          Voir
                        </Button>
                      </Link>
                      <Button variant="outline" size="sm" className="hover:bg-primary/5">
                        Traiter
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
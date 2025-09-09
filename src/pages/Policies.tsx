import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Shield, Calendar, DollarSign, Filter } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const policies = [
  {
    id: "POL-001",
    client: "Martin Dubois",
    type: "Auto",
    numero: "AUTO-2024-001",
    prime: "1,250€",
    statut: "Active",
    debut: "2024-01-01",
    fin: "2024-12-31",
    coverage: "Tous risques"
  },
  {
    id: "POL-002",
    client: "Sophie Leroy",
    type: "Habitation",
    numero: "HAB-2024-002",
    prime: "850€",
    statut: "Active",
    debut: "2024-02-15",
    fin: "2025-02-14",
    coverage: "Multirisque"
  },
  {
    id: "POL-003",
    client: "Jean Moreau",
    type: "Vie",
    numero: "VIE-2024-003",
    prime: "2,400€",
    statut: "En attente",
    debut: "2024-03-01",
    fin: "2044-03-01",
    coverage: "Capital décès"
  },
  {
    id: "POL-004",
    client: "Claire Bernard",
    type: "Santé",
    numero: "SAN-2024-004",
    prime: "180€/mois",
    statut: "Active",
    debut: "2024-01-01",
    fin: "2024-12-31",
    coverage: "Complémentaire"
  }
];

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

export default function Policies() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPolicies = policies.filter(policy =>
    policy.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
    policy.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
    policy.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestion des polices</h1>
          <p className="text-muted-foreground">Gérez votre portefeuille de polices d'assurance</p>
        </div>
        <Button 
          onClick={() => navigate("/policies/add")}
          className="bg-gradient-primary shadow-green hover:shadow-glow"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nouvelle police
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardContent className="p-6">
          <div className="flex gap-4 items-center">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Rechercher une police..."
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
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-primary" />
              <div>
                <div className="text-2xl font-bold text-primary">{policies.length}</div>
                <p className="text-sm text-muted-foreground">Total polices</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5 text-primary" />
              <div>
                <div className="text-2xl font-bold text-primary">4,680€</div>
                <p className="text-sm text-muted-foreground">Primes totales</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-primary" />
              <div>
                <div className="text-2xl font-bold text-primary">
                  {policies.filter(p => p.statut === "Active").length}
                </div>
                <p className="text-sm text-muted-foreground">Polices actives</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-amber-600" />
              <div>
                <div className="text-2xl font-bold text-primary">
                  {policies.filter(p => p.statut === "En attente").length}
                </div>
                <p className="text-sm text-muted-foreground">En attente</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Policies Table */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle className="text-foreground">Liste des polices</CardTitle>
          <CardDescription className="text-muted-foreground">
            {filteredPolicies.length} police(s) trouvée(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Numéro</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Prime</TableHead>
                <TableHead>Couverture</TableHead>
                <TableHead>Période</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPolicies.map((policy) => (
                <TableRow key={policy.id} className="hover:bg-accent/50">
                  <TableCell>
                    <div className="font-medium text-foreground">{policy.numero}</div>
                    <div className="text-sm text-muted-foreground">{policy.id}</div>
                  </TableCell>
                  <TableCell className="font-medium text-foreground">
                    {policy.client}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getTypeColor(policy.type)}>
                      {policy.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium text-foreground">
                    {policy.prime}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {policy.coverage}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    <div className="text-sm">
                      <div>Du {new Date(policy.debut).toLocaleDateString('fr-FR')}</div>
                      <div>Au {new Date(policy.fin).toLocaleDateString('fr-FR')}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(policy.statut)}>
                      {policy.statut}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => navigate(`/policies/${policy.id}`)}
                        className="hover:bg-primary/5"
                      >
                        Voir
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => navigate(`/policies/${policy.id}/edit`)}
                        className="hover:bg-primary/5"
                      >
                        Modifier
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
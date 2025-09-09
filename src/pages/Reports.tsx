import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Download, Calendar, BarChart3, PieChart, TrendingUp, Filter } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const reports = [
  {
    id: "RPT-001",
    nom: "Rapport mensuel - Janvier 2024",
    type: "Performance",
    format: "PDF",
    taille: "2.4 MB",
    dateCreation: "2024-01-31",
    statut: "Disponible",
    auteur: "Système",
    description: "Résumé des performances commerciales du mois"
  },
  {
    id: "RPT-002",
    nom: "Analyse des sinistres Q4 2023",
    type: "Sinistres",
    format: "Excel",
    taille: "1.8 MB",
    dateCreation: "2024-01-15",
    statut: "Disponible",
    auteur: "Marie Analyste",
    description: "Analyse détaillée des sinistres du trimestre"
  },
  {
    id: "RPT-003",
    nom: "Portfolio clients actifs",
    type: "Clients",
    format: "PDF",
    taille: "3.2 MB",
    dateCreation: "2024-01-20",
    statut: "En génération",
    auteur: "Système",
    description: "Liste complète des clients actifs et leurs polices"
  },
  {
    id: "RPT-004",
    nom: "Analyse de conversion leads",
    type: "Commercial",
    format: "Excel",
    taille: "945 KB",
    dateCreation: "2024-01-25",
    statut: "Disponible",
    auteur: "Sophie Commercial",
    description: "Taux de conversion des prospects par source"
  },
  {
    id: "RPT-005",
    nom: "Rapport réglementaire Solvabilité II",
    type: "Réglementaire",
    format: "PDF",
    taille: "5.7 MB",
    dateCreation: "2024-01-10",
    statut: "Disponible",
    auteur: "Cabinet Audit",
    description: "Rapport de conformité Solvabilité II"
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Disponible": return "bg-primary/10 text-primary border-primary/20";
    case "En génération": return "bg-amber-100 text-amber-800 border-amber-200";
    case "Erreur": return "bg-red-100 text-red-800 border-red-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "Performance": return "bg-blue-100 text-blue-800 border-blue-200";
    case "Sinistres": return "bg-red-100 text-red-800 border-red-200";
    case "Clients": return "bg-green-100 text-green-800 border-green-200";
    case "Commercial": return "bg-purple-100 text-purple-800 border-purple-200";
    case "Réglementaire": return "bg-orange-100 text-orange-800 border-orange-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export default function Reports() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Rapports & Analytics</h1>
          <p className="text-muted-foreground">Générez et consultez vos rapports d'activité</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-primary/20 hover:bg-primary/5">
            <Filter className="w-4 h-4 mr-2" />
            Filtres
          </Button>
          <Button className="bg-gradient-primary shadow-green hover:shadow-glow">
            <FileText className="w-4 h-4 mr-2" />
            Nouveau rapport
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-primary" />
              <div>
                <div className="text-2xl font-bold text-primary">{reports.length}</div>
                <p className="text-sm text-muted-foreground">Total rapports</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-green-600" />
              <div>
                <div className="text-2xl font-bold text-primary">
                  {reports.filter(r => r.statut === "Disponible").length}
                </div>
                <p className="text-sm text-muted-foreground">Disponibles</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              <div>
                <div className="text-2xl font-bold text-primary">3</div>
                <p className="text-sm text-muted-foreground">Cette semaine</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-amber-600" />
              <div>
                <div className="text-2xl font-bold text-primary">
                  {reports.filter(r => r.statut === "En génération").length}
                </div>
                <p className="text-sm text-muted-foreground">En cours</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-secondary border-0 shadow-green cursor-pointer hover:shadow-glow transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Rapport de performance</h3>
                <p className="text-sm text-muted-foreground">Générer un rapport mensuel</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green cursor-pointer hover:shadow-glow transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                <PieChart className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Analyse des sinistres</h3>
                <p className="text-sm text-muted-foreground">Étude des réclamations</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green cursor-pointer hover:shadow-glow transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Rapport commercial</h3>
                <p className="text-sm text-muted-foreground">Suivi des ventes</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reports Table */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle className="text-foreground">Rapports récents</CardTitle>
          <CardDescription className="text-muted-foreground">
            Consultez et téléchargez vos rapports
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nom du rapport</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Format</TableHead>
                <TableHead>Taille</TableHead>
                <TableHead>Date création</TableHead>
                <TableHead>Auteur</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.id} className="hover:bg-accent/50">
                  <TableCell>
                    <div>
                      <div className="font-medium text-foreground">{report.nom}</div>
                      <div className="text-sm text-muted-foreground">{report.description}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getTypeColor(report.type)}>
                      {report.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium text-foreground">
                    {report.format}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {report.taille}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(report.dateCreation).toLocaleDateString('fr-FR')}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {report.auteur}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(report.statut)}>
                      {report.statut}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      {report.statut === "Disponible" && (
                        <Button variant="outline" size="sm" className="hover:bg-primary/5">
                          <Download className="w-4 h-4" />
                        </Button>
                      )}
                      <Button variant="outline" size="sm" className="hover:bg-primary/5">
                        Voir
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
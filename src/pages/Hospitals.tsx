import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, MapPin, Phone, Mail, Star, Users, Building } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const hospitals = [
  {
    id: "HOP-001",
    nom: "Hôpital Saint-Louis",
    type: "CHU",
    specialites: ["Cardiologie", "Neurologie", "Oncologie"],
    adresse: "1 Avenue Claude Vellefaux, 75010 Paris",
    telephone: "01 42 49 49 49",
    email: "contact@hopital-saint-louis.fr",
    conventionnement: "Complet",
    note: 4.8,
    litsDisponibles: 850,
    urgences24h: true,
    partenaireDePuis: "2020-01-15"
  },
  {
    id: "HOP-002",
    nom: "Clinique de la Muette",
    type: "Clinique privée",
    specialites: ["Chirurgie esthétique", "Orthopédie", "Ophtalmologie"],
    adresse: "40 Rue Nicolo, 75016 Paris",
    telephone: "01 44 96 60 60",
    email: "info@clinique-muette.fr",
    conventionnement: "Partiel",
    note: 4.6,
    litsDisponibles: 120,
    urgences24h: false,
    partenaireDePuis: "2019-03-22"
  },
  {
    id: "HOP-003",
    nom: "Hôpital Européen Georges Pompidou",
    type: "CHU",
    specialites: ["Cardiologie", "Néphrologie", "Transplantation"],
    adresse: "20 Rue Leblanc, 75015 Paris",
    telephone: "01 56 09 20 00",
    email: "contact@hegp.fr",
    conventionnement: "Complet",
    note: 4.9,
    litsDisponibles: 700,
    urgences24h: true,
    partenaireDePuis: "2018-06-10"
  },
  {
    id: "HOP-004",
    nom: "Clinique du Château de Garches",
    type: "Clinique privée",
    specialites: ["Rééducation", "Neurologie", "Gériatrie"],
    adresse: "104 Boulevard Clemenceau, 92380 Garches",
    telephone: "01 47 41 42 43",
    email: "contact@clinique-garches.fr",
    conventionnement: "Complet",
    note: 4.7,
    litsDisponibles: 200,
    urgences24h: false,
    partenaireDePuis: "2021-09-08"
  },
  {
    id: "HOP-005",
    nom: "Hôpital Bicêtre",
    type: "CHU",
    specialites: ["Pédiatrie", "Maternité", "Urgences"],
    adresse: "78 Rue du Général Leclerc, 94270 Le Kremlin-Bicêtre",
    telephone: "01 45 21 21 21",
    email: "accueil@aphp.fr",
    conventionnement: "Complet",
    note: 4.5,
    litsDisponibles: 950,
    urgences24h: true,
    partenaireDePuis: "2017-11-30"
  }
];

const getConventionnementColor = (type: string) => {
  switch (type) {
    case "Complet": return "bg-primary/10 text-primary border-primary/20";
    case "Partiel": return "bg-amber-100 text-amber-800 border-amber-200";
    case "Non conventionné": return "bg-red-100 text-red-800 border-red-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "CHU": return "bg-blue-100 text-blue-800 border-blue-200";
    case "Clinique privée": return "bg-purple-100 text-purple-800 border-purple-200";
    case "Hôpital public": return "bg-green-100 text-green-800 border-green-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export default function Hospitals() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredHospitals = hospitals.filter(hospital =>
    hospital.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hospital.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hospital.specialites.some(spec => spec.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const totalLits = hospitals.reduce((sum, hospital) => sum + hospital.litsDisponibles, 0);
  const hospitalsWithUrgencies = hospitals.filter(h => h.urgences24h).length;
  const averageRating = hospitals.reduce((sum, h) => sum + h.note, 0) / hospitals.length;

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Hôpitaux partenaires</h1>
          <p className="text-muted-foreground">Réseau de soins conventionnés et partenaires</p>
        </div>
        <Link to={"/hospitals/add"}>
          <Button className="bg-gradient-primary shadow-green hover:shadow-glow">
            <Plus className="w-4 h-4 mr-2" />
            Ajouter un partenaire
          </Button>
        </Link>
      </div>

      {/* Search */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardContent className="p-6">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Rechercher un hôpital..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-background"
            />
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Building className="w-5 h-5 text-primary" />
              <div>
                <div className="text-2xl font-bold text-primary">{hospitals.length}</div>
                <p className="text-sm text-muted-foreground">Hôpitaux partenaires</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-green-600" />
              <div>
                <div className="text-2xl font-bold text-primary">{totalLits.toLocaleString()}</div>
                <p className="text-sm text-muted-foreground">Lits disponibles</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-amber-600" />
              <div>
                <div className="text-2xl font-bold text-primary">{averageRating.toFixed(1)}</div>
                <p className="text-sm text-muted-foreground">Note moyenne</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-5 h-5 text-red-600" />
              <div>
                <div className="text-2xl font-bold text-primary">{hospitalsWithUrgencies}</div>
                <p className="text-sm text-muted-foreground">Urgences 24h/24</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Hospitals Table */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle className="text-foreground">Liste des hôpitaux partenaires</CardTitle>
          <CardDescription className="text-muted-foreground">
            {filteredHospitals.length} établissement(s) trouvé(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Établissement</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Spécialités</TableHead>
                <TableHead>Localisation</TableHead>
                <TableHead>Conventionnement</TableHead>
                <TableHead>Note</TableHead>
                <TableHead>Capacité</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredHospitals.map((hospital) => (
                <TableRow key={hospital.id} className="hover:bg-accent/50">
                  <TableCell>
                    <div>
                      <div className="font-medium text-foreground">{hospital.nom}</div>
                      <div className="text-sm text-muted-foreground">
                        Partenaire depuis {new Date(hospital.partenaireDePuis).getFullYear()}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getTypeColor(hospital.type)}>
                      {hospital.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="max-w-xs">
                      {hospital.specialites.slice(0, 2).map((spec, index) => (
                        <Badge key={index} variant="outline" className="mr-1 mb-1 text-xs">
                          {spec}
                        </Badge>
                      ))}
                      {hospital.specialites.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{hospital.specialites.length - 2}
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-start space-x-2">
                      <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                      <div className="text-sm text-muted-foreground max-w-xs">
                        {hospital.adresse}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getConventionnementColor(hospital.conventionnement)}>
                      {hospital.conventionnement}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-amber-500" />
                      <span className="font-medium text-foreground">{hospital.note}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-center">
                      <div className="font-medium text-foreground">{hospital.litsDisponibles}</div>
                      <div className="text-xs text-muted-foreground">lits</div>
                      {hospital.urgences24h && (
                        <Badge variant="outline" className="text-xs mt-1 bg-red-50 text-red-700">
                          Urgences 24h
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="hover:bg-primary/5">
                        <Phone className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="hover:bg-primary/5">
                        <Mail className="w-4 h-4" />
                      </Button>
                      <Link to={`/hospitals/${hospital?.id}`}>
                      <Button variant="outline" size="sm" className="hover:bg-primary/5">
                        Voir
                      </Button>
                      </Link>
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
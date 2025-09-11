import { useParams, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Edit, Phone, Mail, MapPin, Calendar, User, Shield, FileText } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useEffect, useState } from "react";
import api from "@/lib/axios";

// Mock data - normally from API
const clientData = {
  id: "CL-001",
  nom: "Martin",
  prenom: "Dubois",
  email: "martin.dubois@email.com",
  telephone: "06 12 34 56 78",
  adresse: "15 rue de la République, 75001 Paris",
  dateNaissance: "1985-03-15",
  typeClient: "Particulier",
  dateCreation: "2023-01-15",
  statut: "Actif",
  notes: "Client fidèle depuis 2023, très satisfait de nos services."
};

const clientPolicies = [
  {
    numero: "AUTO-2024-001",
    type: "Auto",
    prime: "1,250€",
    statut: "Active",
    debut: "2024-01-01",
    fin: "2024-12-31"
  },
  {
    numero: "HAB-2024-015",
    type: "Habitation",
    prime: "850€",
    statut: "Active",
    debut: "2024-01-01",
    fin: "2024-12-31"
  }
];

const clientClaims = [
  {
    numero: "SIN-2024-045",
    type: "Auto",
    date: "2024-11-15",
    montant: "2,500€",
    statut: "En cours"
  }
];

export default function UserDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [user, setUser] = useState([]);
  console.log(user);

  useEffect(()=>{
    const getUser = async () => {
      await api.get('auth/users/'+id)
      .then((res)=>{
        setUser(res?.data)
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    getUser();
  }, []); 

  if (!user) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Utilisateur non trouvée</h1>
        <Link to="/users">
          <Button variant="outline">Retour à la liste</Button>
        </Link>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Actif": return "bg-primary/10 text-primary border-primary/20";
      case "Inactif": return "bg-red-100 text-red-800 border-red-200";
      case "Suspendu": return "bg-amber-100 text-amber-800 border-amber-200";
      default: return "bg-muted text-muted-foreground";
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
            onClick={() => navigate("/users")}
            className="border-primary/20 hover:bg-primary/5"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              {user?.first_name} {user?.last_name}
            </h1>
            {/* <p className="text-muted-foreground">Client ID: {user?.id}</p> */}
          </div>
        </div>
        <Button 
          onClick={() => navigate(`/users/${id}/edit`)}
          className="bg-gradient-primary shadow-green hover:shadow-glow"
        >
          <Edit className="w-4 h-4 mr-2" />
          Modifier
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Informations principales */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="w-5 h-5 text-primary" />
                <span>Informations personnelles</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{user?.email}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{user?.phone}</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-muted-foreground mt-1" />
                <span className="text-sm">{user?.address}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">
                  Né le {new Date(user?.date_of_birth).toLocaleDateString('fr-FR')}
                </span>
              </div>
              {/* <div className="flex items-start space-x-3">
                <Shield className="w-4 h-4 text-muted-foreground mt-1" />
                <span className="">{user?.role}</span>
              </div> */}

              {/* <div className="pt-2">
                <Badge variant="outline" className={getStatusColor(user?.statut)}>
                  {user?.role}
                </Badge>
              </div> */}
            </CardContent>
          </Card>

          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle>Rôle</CardTitle>
            </CardHeader>
            <CardContent>
              <h3 className="text-muted-foreground"><b style={{textTransform: 'uppercase'}}>{user?.role}</b></h3>
            </CardContent>
          </Card>
        </div>

        {/* Polices et sinistres */}
        <div className="lg:col-span-2 space-y-6">
          {/* Polices */}
          {/* <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-primary" />
                <span>Polices d'assurance</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Numéro</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Prime</TableHead>
                    <TableHead>Période</TableHead>
                    <TableHead>Statut</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {clientPolicies.map((policy) => (
                    <TableRow key={policy.numero}>
                      <TableCell className="font-medium">{policy.numero}</TableCell>
                      <TableCell>{policy.type}</TableCell>
                      <TableCell>{policy.prime}</TableCell>
                      <TableCell className="text-sm">
                        {new Date(policy.debut).toLocaleDateString('fr-FR')} - {new Date(policy.fin).toLocaleDateString('fr-FR')}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                          {policy.statut}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card> */}

          {/* Sinistres */}
          {/* <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-primary" />
                <span>Sinistres</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Numéro</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Montant</TableHead>
                    <TableHead>Statut</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {clientClaims.map((claim) => (
                    <TableRow key={claim.numero}>
                      <TableCell className="font-medium">{claim.numero}</TableCell>
                      <TableCell>{claim.type}</TableCell>
                      <TableCell>{new Date(claim.date).toLocaleDateString('fr-FR')}</TableCell>
                      <TableCell>{claim.montant}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-200">
                          {claim.statut}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card> */}
        </div>
      </div>
    </div>
  );
}
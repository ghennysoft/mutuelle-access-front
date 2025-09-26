import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Plus, Phone, Mail, MapPin, Filter } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import api from "@/lib/axios";

const clients = [
  {
    id: 1,
    nom: "Martin Dubois",
    email: "martin.dubois@email.com",
    telephone: "06 12 34 56 78",
    ville: "Paris",
    polices: 3,
    statut: "Actif",
    derniereActivite: "2024-01-15"
  },
  {
    id: 2,
    nom: "Sophie Leroy",
    email: "sophie.leroy@email.com",
    telephone: "06 98 76 54 32",
    ville: "Lyon",
    polices: 2,
    statut: "Actif",
    derniereActivite: "2024-01-14"
  },
  {
    id: 3,
    nom: "Jean Moreau",
    email: "jean.moreau@email.com",
    telephone: "06 45 67 89 01",
    ville: "Marseille",
    polices: 1,
    statut: "Prospect",
    derniereActivite: "2024-01-12"
  },
  {
    id: 4,
    nom: "Claire Bernard",
    email: "claire.bernard@email.com",
    telephone: "06 23 45 67 89",
    ville: "Toulouse",
    polices: 4,
    statut: "Actif",
    derniereActivite: "2024-01-10"
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Actif": return "bg-primary/10 text-primary border-primary/20";
    case "Prospect": return "bg-blue-100 text-blue-800 border-blue-200";
    case "Inactif": return "bg-gray-100 text-gray-800 border-gray-200";
    default: return "bg-muted text-muted-foreground";
  }
};

export default function Users() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState([]);
  
  useEffect(()=>{
    const getUsers = async () => {
      await api.get('auth/users/')
      .then((res)=>{
        setUsers(res?.data?.results)
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    getUsers();
  }, []);  

  const filteredUsers = users?.filter(user =>
    user?.first_name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    user?.last_name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    user?.email?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestion des utilisateurs</h1>
          <p className="text-muted-foreground">Gérez votre portefeuille utilisateurs</p>
        </div>
        <Button 
          onClick={() => navigate("/users/add")}
          className="bg-gradient-primary shadow-green hover:shadow-glow"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nouvel Utilisateur
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardContent className="p-6">
          <div className="flex gap-4 items-center">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Rechercher un client?..."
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
      {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-primary">{clients.length}</div>
            <p className="text-sm text-muted-foreground">Total clients</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-primary">
              {clients.filter(c => c.statut === "Actif").length}
            </div>
            <p className="text-sm text-muted-foreground">Clients actifs</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-primary">
              {clients.filter(c => c.statut === "Prospect").length}
            </div>
            <p className="text-sm text-muted-foreground">Prospects</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-primary">
              {clients.reduce((total, client) => total + client?.polices, 0)}
            </div>
            <p className="text-sm text-muted-foreground">Total polices</p>
          </CardContent>
        </Card>
      </div> */}

      {/* Clients Table */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle className="text-foreground">Liste des utilisateurs</CardTitle>
          <CardDescription className="text-muted-foreground">
            {filteredUsers?.length} utilisateur(s) trouvé(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Noms</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Genre</TableHead>
                <TableHead>Date de naissance</TableHead>
                <TableHead>Adresse</TableHead>
                <TableHead>Rôle</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers?.map((user) => (
                <TableRow key={user?.id} className="hover:bg-accent/50">
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={`/placeholder-avatar-${user?.id}.jpg`} />
                        <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                          {user?.first_name?.slice(0,1)}{user?.last_name?.slice(0,1)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-foreground">{user?.first_name}&nbsp;{user?.last_name}</div>
                        {/* <div className="text-sm text-muted-foreground">#{user?.id.toString().padStart(4, '0')}</div> */}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center text-sm">
                        <Mail className="w-4 h-4 mr-2 text-muted-foreground" />
                        {user?.email}
                      </div>
                      <div className="flex items-center text-sm">
                        <Phone className="w-4 h-4 mr-2 text-muted-foreground" />
                        {user?.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {user?.gender==='F'&&'Femme'}
                    {user?.gender==='M'&&'Homme'}
                    {user?.gender==='A'&&'Autre'}
                  </TableCell>
                  <TableCell>
                    {new Date(user?.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center min-w-32">
                      <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                      {user?.address}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      {user?.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => navigate(`/users/${user?.id}`)}
                        className="hover:bg-primary/5"
                      >
                        Voir
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => navigate(`/users/${user?.id}/edit`)}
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
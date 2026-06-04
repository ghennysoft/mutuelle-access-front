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
import api from "@/lib/axios"


export default function Clients() { 
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [clients, setClients] = useState([]);
  
  useEffect(()=>{
    const getClients = async () => {
      await api.get('clients/clients/')
      .then((res)=>{
        setClients(res?.data?.results)
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    getClients();
  }, []);  

  const filteredClients = clients?.filter(user =>
    user?.first_name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    user?.last_name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    user?.email?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestion des clients</h1>
          <p className="text-muted-foreground">Gérez votre portefeuille client et prospects</p>
        </div>
        <Button 
          onClick={() => navigate("/clients/add")}
          className="bg-gradient-primary shadow-green hover:shadow-glow"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nouveau client
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardContent className="p-6">
          <div className="flex gap-4 items-center">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Rechercher un client..."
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
            <div className="text-2xl font-bold text-primary">{clients.length}</div>
            <p className="text-sm text-muted-foreground">Total clients</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-primary">
              {clients?.length}
            </div>
            <p className="text-sm text-muted-foreground">Clients actifs</p>
          </CardContent>
        </Card>
        {/* <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-primary">
              {clients.filter(c => c.statut === "Prospect").length}
            </div>
            <p className="text-sm text-muted-foreground">Prospects</p>
          </CardContent>
        </Card> */}
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-primary">
              {clients.reduce((total, client) => total + client.polices, 0)}
            </div>
            <p className="text-sm text-muted-foreground">Total polices</p>
          </CardContent>
        </Card>
      </div>

      {/* Clients Table */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle className="text-foreground">Liste des clients</CardTitle>
          <CardDescription className="text-muted-foreground">
            {filteredClients.length} client(s) trouvé(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Client</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Localisation</TableHead>
                <TableHead>Polices</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Dernière activité</TableHead>""
                <TableHead>Actions</TableHead>
                
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClients.map((client) => (
                <TableRow key={client.id} className="hover:bg-accent/50">
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={`${client.profile_picture}`} />
                        <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                          {client.first_name}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-foreground">{client.first_name} {client.last_name}</div>
                        <div className="text-sm text-muted-foreground">{client.unique_id}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center text-sm">
                        <Mail className="w-4 h-4 mr-2 text-muted-foreground" />
                        {client.email}
                      </div>
                      <div className="flex items-center text-sm">
                        <Phone className="w-4 h-4 mr-2 text-muted-foreground" />
                        {client.phoneNumber}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                      {client.address}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      {client.polices} police(s)
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={""}>
                      {client.statut}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(client.derniereActivite).toLocaleDateString('fr-FR')}
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => navigate(`/clients/${client.id}`)}
                        className="hover:bg-primary/5"
                      >
                        Voir
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => navigate(`/clients/${client.id}/edit`)}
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
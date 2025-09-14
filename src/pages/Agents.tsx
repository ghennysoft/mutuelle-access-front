import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Phone, Mail, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import api from "@/lib/axios";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const getStatusColor = (status: string) => {
  switch (status) {
    case "PO": return "bg-blue-100 text-blue-800 border-blue-200";
    case "PNO": return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "PN": return "bg-red-100 text-red-800 border-red-200";
    // case "Chaud": return "bg-orange-100 text-orange-800 border-orange-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export default function Agents() { 
  const [searchTerm, setSearchTerm] = useState("");
  const [agents, setAgents] = useState([]);
  console.log(agents);

  useEffect(()=>{
    const getAgent = async () => {
      await api.get('agents/agents/')
      .then((res)=>{
        setAgents(res?.data?.results)
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    getAgent();
  }, []); 

  const filteredAgent = agents?.filter(agent =>
    agent?.user_details?.first_name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    agent?.user_details?.last_name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    agent?.user_details?.email?.toLowerCase()?.includes(searchTerm?.toLowerCase())
    // agent?.status?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );
  console.log(filteredAgent)

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestion des agents</h1>
          <p className="text-muted-foreground">Suivez et convertissez vos agent en clients</p>
        </div>
        <Link to="/agents/add">
          <Button className="bg-gradient-primary shadow-green hover:shadow-glow">
            <Plus className="w-4 h-4 mr-2" />
            Nouvel agent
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
                placeholder="Rechercher un prospect..."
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
      {/* <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <div>
                <div className="text-2xl font-bold text-primary">{leads.length}</div>
                <p className="text-sm text-muted-foreground">Total Agent</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-red-600" />
              <div>
                <div className="text-2xl font-bold text-primary">
                  {leads.filter(l => l.statut === "Très chaud").length}
                </div>
                <p className="text-sm text-muted-foreground">Très chauds</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-orange-600" />
              <div>
                <div className="text-2xl font-bold text-primary">
                  {leads.filter(l => l.statut === "Chaud").length}
                </div>
                <p className="text-sm text-muted-foreground">Chauds</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-600" />
              <div>
                <div className="text-2xl font-bold text-primary">
                  {leads.filter(l => l.statut === "Tiède").length}
                </div>
                <p className="text-sm text-muted-foreground">Tièdes</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <div>
                <div className="text-2xl font-bold text-primary">
                  {Math.round(leads.reduce((sum, lead) => sum + lead.score, 0) / leads.length)}
                </div>
                <p className="text-sm text-muted-foreground">Score moyen</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div> */}

      {/* Leads Table */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle className="text-foreground">Liste des agents</CardTitle>
          <CardDescription className="text-muted-foreground">
            {filteredAgent?.length} prospect(s) trouvé(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Agent</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Code agent</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAgent?.map((agent) => (
                <TableRow key={agent?.id} className="hover:bg-accent/50">
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={`/placeholder-avatar-${agent?.id}.jpg`} />
                        <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                          {agent?.user_details?.first_name?.slice(0,1)}{agent?.user_details?.last_name?.slice(0,1)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-foreground">{agent?.user_details?.first_name}&nbsp;{agent?.user_details?.last_name}</div>
                        <small className="text-muted-foreground">
                          Le&nbsp;{new Date(agent?.created_at).toLocaleDateString('fr-FR')}
                        </small>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center text-sm">
                        <Mail className="w-4 h-4 mr-2 text-muted-foreground" />
                        {agent?.user_details?.email}
                      </div>
                      <div className="flex items-center text-sm">
                        <Phone className="w-4 h-4 mr-2 text-muted-foreground" />
                        {agent?.user_details?.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {agent?.agent_id}
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      {/* <Button variant="outline" size="sm" className="hover:bg-primary/5">
                        <Phone className="w-4 h-4" />
                      </Button> */}
                      <Link to={`/agents/${agent?.id}`}>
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
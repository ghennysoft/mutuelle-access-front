import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Plus, Phone, Mail, Star, TrendingUp, Filter } from "lucide-react";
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


const leads = [
  {
    id: 1,
    nom: "Pierre Martineau",
    email: "pierre.martineau@email.com",
    telephone: "06 11 22 33 44",
    source: "Site web",
    interet: "Auto",
    score: 85,
    statut: "Chaud",
    dateContact: "2024-01-25",
    commercial: "Sophie Commercial",
    notes: "Intéressé par une assurance tous risques"
  },
  {
    id: 2,
    nom: "Lucie Petit",
    email: "lucie.petit@email.com",
    telephone: "06 55 66 77 88",
    source: "Recommandation",
    interet: "Habitation",
    score: 92,
    statut: "Très chaud",
    dateContact: "2024-01-24",
    commercial: "Marc Vendeur",
    notes: "Achat immobilier prévu en mars"
  },
  {
    id: 3,
    nom: "Thomas Girard",
    email: "thomas.girard@email.com",
    telephone: "06 99 88 77 66",
    source: "Publicité",
    interet: "Vie",
    score: 45,
    statut: "Tiède",
    dateContact: "2024-01-23",
    commercial: "Sophie Commercial",
    notes: "Demande d'information générale"
  },
  {
    id: 4,
    nom: "Isabelle Robin",
    email: "isabelle.robin@email.com",
    telephone: "06 12 34 56 78",
    source: "Partenaire",
    interet: "Santé",
    score: 78,
    statut: "Chaud",
    dateContact: "2024-01-22",
    commercial: "Marc Vendeur",
    notes: "Recherche complémentaire santé famille"
  },
  {
    id: 5,
    nom: "François Blanc",
    email: "francois.blanc@email.com",
    telephone: "06 87 65 43 21",
    source: "Salon",
    interet: "Pro",
    score: 30,
    statut: "Froid",
    dateContact: "2024-01-20",
    commercial: "Sophie Commercial",
    notes: "Entrepreneur, à recontacter plus tard"
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "PO": return "bg-blue-100 text-blue-800 border-blue-200";
    case "PNO": return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "PN": return "bg-red-100 text-red-800 border-red-200";
    // case "Chaud": return "bg-orange-100 text-orange-800 border-orange-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

const getScoreColor = (score: number) => {
  if (score >= 80) return "text-red-600";
  if (score >= 60) return "text-orange-600";
  if (score >= 40) return "text-yellow-600";
  return "text-blue-600";
};

const getInterestColor = (interest: string) => {
  switch (interest) {
    case "PO": return "bg-green-100 text-green-800 border-green-200";
    case "PNO": return "bg-blue-100 text-blue-800 border-blue-200";
    case "PN": return "bg-purple-100 text-purple-800 border-purple-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export default function Leads() { 
  const [searchTerm, setSearchTerm] = useState("");
  const [prospects, setProspects] = useState([]);
  console.log(prospects);

  useEffect(()=>{
    const getProspects = async () => {
      await api.get('prospects/prospects/')
      .then((res)=>{
        setProspects(res?.data?.results)
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    getProspects();
  }, []); 

  const filteredProspects = prospects?.filter(prospect =>
    prospect?.first_name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    prospect?.last_name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    prospect?.email?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    prospect?.status?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );
  console.log(filteredProspects)

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestion des prospects</h1>
          <p className="text-muted-foreground">Suivez et convertissez vos prospects en clients</p>
        </div>
        <Link to="/leads/add">
          <Button className="bg-gradient-primary shadow-green hover:shadow-glow">
            <Plus className="w-4 h-4 mr-2" />
            Nouveau prospect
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
                <p className="text-sm text-muted-foreground">Total prospects</p>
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
          <CardTitle className="text-foreground">Liste des prospects</CardTitle>
          <CardDescription className="text-muted-foreground">
            {filteredProspects?.length} prospect(s) trouvé(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Prospect</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Genre</TableHead>
                <TableHead>Occupation</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Agent</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProspects?.map((prospect) => (
                <TableRow key={prospect?.id} className="hover:bg-accent/50">
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      {/* <Avatar className="w-10 h-10">
                        <AvatarImage src={`/placeholder-avatar-${prospect?.id}.jpg`} />
                        <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                          {prospect?.first_name?.slice(0,1)}{prospect?.last_name?.slice(0,1)}
                        </AvatarFallback>
                      </Avatar> */}
                      <div>
                        <div className="font-medium text-foreground">{prospect?.first_name}&nbsp;{prospect?.last_name}</div>
                        <small className="text-muted-foreground">
                          Le&nbsp;{new Date(prospect?.created_at).toLocaleDateString('fr-FR')}
                        </small>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center text-sm">
                        <Mail className="w-4 h-4 mr-2 text-muted-foreground" />
                        {prospect?.email}
                      </div>
                      <div className="flex items-center text-sm">
                        <Phone className="w-4 h-4 mr-2 text-muted-foreground" />
                        {prospect?.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {prospect?.gender==='F'&&'Femme'}
                    {prospect?.gender==='M'&&'Homme'}
                    {prospect?.gender==='A'&&'Autre'}
                  </TableCell>
                  <TableCell>
                    {prospect?.occupation}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {prospect?.source==='web'&&'Site web'}
                      {prospect?.source==='pub'&&'Publicité'}
                      {prospect?.source==='social'&&'Réseau sociaux'}
                      {prospect?.source==='activity'&&'Activité'}
                      {prospect?.source==='friend'&&"Quelqu'un"}
                      {prospect?.source==='other'&&'Autre'}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(prospect?.status)}>
                      {prospect?.status==='PO'&&'Promesse officielle'}
                      {prospect?.status==='PNO'&&'Promesse non officielle'}
                      {prospect?.status==='PN'&&'Promesse non interessé'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {prospect?.agent ? prospect?.agent : '-----'}
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="hover:bg-primary/5">
                        <Phone className="w-4 h-4" />
                      </Button>
                      <Link to={`/leads/${prospect?.id}`}>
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
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Plus, DollarSign, Target, TrendingUp, Calendar, Filter } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import api from "@/lib/axios";


const getStatusColor = (status: string) => {
  switch (status) {
    case "Finalisée": return "bg-primary/10 text-primary border-primary/20";
    case "En cours": return "bg-blue-100 text-blue-800 border-blue-200";
    case "En attente paiement": return "bg-amber-100 text-amber-800 border-amber-200";
    case "Proposition envoyée": return "bg-purple-100 text-purple-800 border-purple-200";
    case "Annulée": return "bg-red-100 text-red-800 border-red-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export default function   Sales() {
  const user = JSON.parse(localStorage.getItem('user'))?.id;
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [paiements, setPaiements] = useState([]);
  useEffect(()=>{
    const getPaiements = async () => {
      await api.get('payments/payments/')
      .then((res)=>{
        setPaiements(res?.data?.results)
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    getPaiements();
  }, []);  


  const [agent, setAgent] = useState(null);
  useEffect(()=>{
    const getAgent = async () => {
      try {
        await api.get(`agents/${user}`)
        .then((res)=>{
          setAgent(res?.data)
        })
        .catch((err)=>{
          console.log(err)
        })
      } catch (error) {
        console.log(error)
      }
    }
    getAgent();
  }, [user]);


  const filteredSales = paiements?.filter(sale =>
    sale?.client?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    sale?.agent?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    sale?.reference?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  const totalVentes = paiements.filter(s => s.statut === "Finalisée").length;
  const chiffreAffaires = paiements
    .filter(s => s.statut === "Finalisée")
    .reduce((sum, sale) => sum + parseFloat(sale.montant.replace(/[€,]/g, '')), 0);
  const commissionsTotal = paiements
    .filter(s => s.statut === "Finalisée")
    .reduce((sum, sale) => sum + parseFloat(sale.commission.replace(/[€,]/g, '')), 0);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Suivi des ventes</h1>
          <p className="text-muted-foreground">Gérez votre pipeline commercial et vos performances</p>
          <Badge variant="outline" className="bg-blue-400 text-white">
            Solde disponible : {agent?.solde ? agent?.solde+' Fc' : 0+' Fc' }
          </Badge>
        </div>
        <Button 
          className="bg-gradient-primary shadow-green hover:shadow-glow"
          onClick={() => navigate("/sales/add")}
        >
          <Plus className="w-4 h-4 mr-2" />
          Nouvelle vente
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardContent className="p-6">
          <div className="flex gap-4 items-center">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Rechercher une vente..."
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
            <div className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-primary" />
              <div>
                <div className="text-2xl font-bold text-primary">{totalVentes}</div>
                <p className="text-sm text-muted-foreground">Ventes finalisées</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5 text-green-600" />
              <div>
                <div className="text-2xl font-bold text-primary">
                  {chiffreAffaires.toLocaleString('fr-FR')}
                </div>
                <p className="text-sm text-muted-foreground">Chiffre d'affaires</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <div>
                <div className="text-2xl font-bold text-primary">
                  {commissionsTotal.toLocaleString('fr-FR')}$
                </div>
                <p className="text-sm text-muted-foreground">Commissions</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-amber-600" />
              <div>
                <div className="text-2xl font-bold text-primary">
                  {paiements.filter(s => s.statut === "En cours" || s.statut === "Proposition envoyée").length}
                </div>
                <p className="text-sm text-muted-foreground">En pipeline</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div> */}

      {/* Sales Performance Cards */}
      {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardHeader>
            <CardTitle className="text-foreground">Objectifs du mois</CardTitle>
            <CardDescription className="text-muted-foreground">Janvier 2024</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Chiffre d'affaires</span>
                <span className="font-medium text-foreground">
                  {chiffreAffaires.toLocaleString('fr-FR')}€ / 15,000€
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-gradient-primary h-2 rounded-full" 
                  style={{ width: `${Math.min((chiffreAffaires / 15000) * 100, 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Nombre de ventes</span>
                <span className="font-medium text-foreground">{totalVentes} / 20</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-gradient-primary h-2 rounded-full" 
                  style={{ width: `${Math.min((totalVentes / 20) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardHeader>
            <CardTitle className="text-foreground">Top commerciaux</CardTitle>
            <CardDescription className="text-muted-foreground">Performances ce mois</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-gradient-primary text-primary-foreground text-xs">
                      MV
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium text-foreground">Marc Vendeur</span>
                </div>
                <span className="text-primary font-bold">3,660€</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-gradient-primary text-primary-foreground text-xs">
                      SC
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium text-foreground">Sophie Commercial</span>
                </div>
                <span className="text-primary font-bold">3,100€</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div> */}

      {/* Sales Table */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle className="text-foreground">Historique des ventes</CardTitle>
          <CardDescription className="text-muted-foreground">
            {filteredSales.length} vente(s) trouvée(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Référence</TableHead>
                <TableHead>Client</TableHead>
                {/* <TableHead>Produit</TableHead> */}
                <TableHead>Montant</TableHead>
                {/* <TableHead>Commission</TableHead> */}
                <TableHead>Agent</TableHead>
                {/* <TableHead>Statut</TableHead> */}
                <TableHead>Date</TableHead>
                {/* <TableHead>Actions</TableHead> */}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSales.map((sale) => (
                <TableRow key={sale?.id} className="hover:bg-accent/50">
                  <TableCell>
                    <div className="font-medium text-foreground">{sale?.reference}</div>
                    {/* <div className="text-sm text-muted-foreground">{sale?.methode}</div> */}
                  </TableCell>
                  <TableCell className="font-medium text-foreground">
                    {sale?.client_details?.first_name} {sale?.client_details?.last_name}
                  </TableCell>
                  {/* <TableCell className="text-muted-foreground max-w-xs truncate">
                    {sale?.produit}
                  </TableCell> */}
                  <TableCell className="font-bold text-primary">
                    {sale?.amount} Fc
                  </TableCell>
                  {/* <TableCell className="font-medium text-green-600">
                    {sale?.commission}
                  </TableCell> */}
                  <TableCell className="text-muted-foreground">
                    {sale?.agent_details?.first_name} {sale?.agent_details?.last_name}
                  </TableCell>
                  {/* <TableCell>
                    <Badge variant="outline" className={getStatusColor(sale?.statut)}>
                      {sale?.statut}
                    </Badge>
                  </TableCell> */}
                  <TableCell className="text-muted-foreground">
                    Le {new Date(sale?.created_at).toLocaleDateString('fr-FR')}
                  </TableCell>
                  {/* <TableCell>
                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="hover:bg-primary/5"
                        onClick={() => navigate(`/sales/${sale.id}/edit`)}
                      >
                        Modifier
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="hover:bg-primary/5"
                        onClick={() => navigate(`/sales/${sale.id}`)}
                      >
                        Voir
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="hover:bg-primary/5"
                        onClick={() => navigate(`/invoice/${sale.id}`)}
                      >
                        Facture
                      </Button>
                    </div>
                  </TableCell> */}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
import { useParams, useNavigate } from "react-router-dom";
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


export default function AgentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [agent, setAgent] = useState(null);
  console.log(agent)
  useEffect(()=>{
    const getAgent = async () => {
      try {
        await api.get(`auth/profile/`)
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
  }, [id]); 

  const [payments, setPayments] = useState(null);
  console.log(payments)
  useEffect(()=>{
    const getPayments = async () => {
      try {
        await api.get(`payments/agent/${id}/`)
        .then((res)=>{
          setPayments(res?.data)
        })
        .catch((err)=>{
          console.log(err)
        })
      } catch (error) {
        console.log(error)
      }
    }
    getPayments();
  }, [id]); 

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
            onClick={() => navigate("/agents")}
            className="border-primary/20 hover:bg-primary/5"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              {agent?.first_name} {agent?.last_name}
            </h1>
            <p className="text-muted-foreground">agent ID: {agent?.unique_id}</p>
          </div>
        </div>
        <Button 
          // onClick={() => navigate(`/agents/${id}/edit`)}
          className="bg-gradient-primary shadow-green hover:shadow-glow"
        >
          <Edit className="w-4 h-4 mr-2" />
          Modifier
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Informations principales */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="w-5 h-5 text-primary" />
                <span>Informations personnelles</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-5">
                <img src={agent?.profile_picture} alt="profile picture" width={100} className="" />
                <div className="flex-1 space-y-2">
                  {/* <div className="flex items-center space-x-3">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{agent?.email}</span>
                  </div> */}
                  <div className="flex items-center space-x-3">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{agent?.phoneNumber}</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-4 h-4 text-muted-foreground mt-1" />
                    <span className="text-sm">{agent?.address}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">
                      Né le {new Date(agent?.date_of_birth).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                  <div className="pt-2">
                    <Badge variant="outline" className={getStatusColor(agent?.statut)}>
                      {agent?.statut}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle>Notes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <span className="text-sm">Contact d'urgence : </span>
                <span className="text-sm"><b>{agent?.emergency_contact}</b></span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-sm">Numéro de téléphone : </span>
                <span className="text-sm"><b>{agent?.emergency_phoneNumber}</b></span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-sm">Type de relation : </span>
                <span className="text-sm"><b>{agent?.emergency_relation}</b></span>
              </div>
              <div className="pt-2">
                <Badge variant="outline" className={getStatusColor(agent?.statut)}>
                  {agent?.statut}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Polices et sinistres */}
        <div className="lg:col-span-1 space-y-6">
          {/* Polices */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-primary" />
                <span>Historique de paiements</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Référence</TableHead>
                    <TableHead>Méthode</TableHead>
                    <TableHead>Montant</TableHead>
                    <TableHead>Date</TableHead>
                    {/* <TableHead>Statut</TableHead> */}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payments?.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-medium">{payment.reference}</TableCell>
                      <TableCell>{payment.method}</TableCell>
                      <TableCell>{payment.amount} Fc</TableCell>
                      <TableCell className="text-sm">
                        Le {new Date(payment.created_at).toLocaleDateString('fr-FR')}
                      </TableCell>
                      {/* <TableCell>
                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                          {payment.statut}
                        </Badge>
                      </TableCell> */}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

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
                  {agentClaims.map((claim) => (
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
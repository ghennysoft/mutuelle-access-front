import { useParams, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Edit, Phone, Mail, MapPin, Calendar, User, Shield, GemIcon, IdCard } from "lucide-react";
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
import { DepotForm } from "@/components/forms/depot-form";


export default function AgentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [openForm, setOpenForm] = useState(false);

  const [agent, setAgent] = useState(null);
  useEffect(()=>{
    const getAgent = async () => {
      try {
        await api.get(`agents/agents/${id}`)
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
  useEffect(()=>{
    if(agent){
      const getPayments = async () => {
        try {
          await api.get(`payments/${agent?.user_details?.id}/`)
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
    }
  }, [agent, agent?.user_details?.id]);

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
            <p className="text-muted-foreground">agent ID: {agent?.agent_id}</p>
            <Badge variant="outline" className="bg-blue-400 text-white">
              Solde disponible : {agent?.solde ? agent?.solde+' Fc' : 0+' Fc' }
            </Badge>
          </div>
        </div>
        {/* <Button 
          onClick={() => setOpenForm(!openForm)}
          className="bg-gradient-primary shadow-green hover:shadow-glow"
        >
          <Edit className="w-4 h-4 mr-2" />
          Depôt
        </Button> */}
        <Link 
          to="/deposits/add"
          className="bg-gradient-primary shadow-green hover:shadow-glow"
        >
          <Edit className="w-4 h-4 mr-2" />
          Depôt
        </Link>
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
                <div>
                  <img src={agent?.profile_picture} alt="profile picture" width={100} className="" />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{agent?.email}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <GemIcon className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{agent?.gender==='F'?'Femme':'Homme'}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{agent?.phone_number}</span>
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
                  <div>
                    <div className="flex items-center space-x-3 mb-3">
                      <IdCard className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">
                        {agent?.identity_card_type === 'electeur' && "Carte d'électeur"}
                        {agent?.identity_card_type === 'passport' && "Passport"}
                        {agent?.identity_card_type === 'permis' && "Permis de conduire"}
                      </span>
                    </div>
                    <img src={agent?.identity_card} alt={agent?.identity_card_type} width={200} />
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
                <span className="text-sm"><b>{agent?.emergency_phone_number}</b></span>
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

      {openForm && <div className="fixed left-0 top-0 w-full h-screen flex justify-center items-center z-30" style={{backgroundColor: "rgba(0,0,0,0.5)"}}>
        <DepotForm agent={agent} closeForm={()=>setOpenForm(!openForm)} />
      </div>}
    </div>
  );
}
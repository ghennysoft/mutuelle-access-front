import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom"
import { ArrowLeft, Edit, Phone, Mail, Building, Calendar, Euro, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import api from "@/lib/axios";

// Mock data
const data = {
  id: "LEAD-2024-001",
  name: "Marie Martin",
  email: "marie.martin@email.com",
  phone: "+33 1 98 76 54 32",
  company: "Tech Solutions",
  source: "Site web",
  status: "Qualifié",
  interest: "Auto",
  budget: 200,
  notes: "Intéressée par une assurance auto complète pour sa nouvelle voiture. Budget flexible.",
  dateCreated: "2024-01-20",
  lastContact: "2024-01-22",
  score: 85,
  activities: [
    { date: "2024-01-22", type: "Appel", description: "Discussion sur les besoins en assurance auto" },
    { date: "2024-01-21", type: "Email", description: "Envoi de la brochure assurance auto" },
    { date: "2024-01-20", type: "Formulaire", description: "Demande d'information via le site web" }
  ]
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "Nouveau": return "bg-blue-100 text-blue-800 border-blue-200"
    case "Contacté": return "bg-yellow-100 text-yellow-800 border-yellow-200"
    case "Qualifié": return "bg-green-100 text-green-800 border-green-200"
    case "Converti": return "bg-purple-100 text-purple-800 border-purple-200"
    case "Perdu": return "bg-red-100 text-red-800 border-red-200"
    default: return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

const getScoreColor = (score: number) => {
  if (score >= 80) return "text-green-600"
  if (score >= 60) return "text-yellow-600"
  return "text-red-600"
}

export default function LeadDetail() {
  const { id } = useParams()
  const [prospect, setProspect] = useState([]);

  useEffect(()=>{
    const getProspect = async () => {
      await api.get('prospects/prospects/'+id)
      .then((res)=>{
        setProspect(res?.data)
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    getProspect();
  }, []); 

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/leads">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">{prospect?.first_name} {prospect?.last_name}</h1>
            {/* <p className="text-muted-foreground">Prospect {prospect?.id}</p> */}
          </div>
        </div>
        <Link to={`/leads/${id}/edit`}>
          <Button>
            <Edit className="w-4 h-4 mr-2" />
            Modifier
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Informations générales</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Genre</label>
                  <p className="font-medium flex items-center gap-2">
                    {prospect?.gender==='F'&&'Femme'}
                    {prospect?.gender==='H'&&'Homme'}
                    {prospect?.gender==='A'&&'Autre'}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Occupation</label>
                  <p className="font-medium">
                    {prospect?.occupation}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Source</label>
                  <p className="font-medium">
                    {prospect?.source==='web'&&'Site web'}
                    {prospect?.source==='pub'&&'Publicité'}
                    {prospect?.source==='social'&&'Réseau sociaux'}
                    {prospect?.source==='activity'&&'Activité'}
                    {prospect?.source==='friend'&&"Quelqu'un"}
                    {prospect?.source==='other'&&'Autre'}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Date de création</label>
                  <p className="font-medium flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {new Date(prospect?.created_at).toLocaleDateString('fr-FR')}
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Statut</label>
                  <div className="mt-1">
                    <Badge className={getStatusColor(prospect?.status)}>
                      {prospect?.status}
                    </Badge>
                  </div>
                </div>
                {/* <div>
                  <label className="text-sm font-medium text-muted-foreground">Score</label>
                  <div className="mt-1">
                    <span className={`font-bold ${getScoreColor(prospect?.score)}`}>
                      {prospect?.score}/100
                    </span>
                  </div>
                </div> */}
              </div>
            </CardContent>
          </Card>

          {/* <Card>
            <CardHeader>
              <CardTitle>Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed">{prospect?.notes}</p>
            </CardContent>
          </Card> */}

          <Card>
            <CardHeader>
              <CardTitle>Historique des activités</CardTitle>
            </CardHeader>
            <CardContent>
              {/* <div className="space-y-4">
                {prospect?.activities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      {activity.type === "Appel" && <Phone className="w-4 h-4" />}
                      {activity.type === "Email" && <Mail className="w-4 h-4" />}
                      {activity.type === "Formulaire" && <User className="w-4 h-4" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{activity.type}</span>
                        <span className="text-sm text-muted-foreground">
                          {new Date(activity.date).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{activity.description}</p>
                    </div>
                  </div>
                ))}
              </div> */}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium">{prospect?.first_name} {prospect?.last_name}</h4>
                <div className="space-y-2 mt-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="w-4 h-4" />
                    {prospect?.email}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="w-4 h-4" />
                    {prospect?.phone}
                  </div>
                  {/* {prospect?.company && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Building className="w-4 h-4" />
                      {prospect?.company}
                    </div>
                  )} */}
                </div>
              </div>
              <Separator />
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full">
                  <Phone className="w-4 h-4 mr-2" />
                  Appeler
                </Button>
                <Button variant="outline" size="sm" className="w-full">
                  <Mail className="w-4 h-4 mr-2" />
                  Envoyer un email
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* <Card>
            <CardHeader>
              <CardTitle>Score de qualification</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className={`text-3xl font-bold ${getScoreColor(prospect?.score)}`}>
                  {prospect?.score}/100
                </div>
                <Progress value={prospect?.score} className="mt-2" />
              </div>
              <div className="text-sm text-muted-foreground">
                <p>Score basé sur :</p>
                <ul className="list-disc list-inside mt-1 space-y-1">
                  <li>Engagement (+30)</li>
                  <li>Budget adéquat (+25)</li>
                  <li>Besoin identifié (+20)</li>
                  <li>Timeline claire (+10)</li>
                </ul>
              </div>
            </CardContent>
          </Card> */}
        </div>
      </div>
    </div>
  )
}
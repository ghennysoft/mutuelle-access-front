import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar, Clock, MapPin, Users, Phone, Mail, Edit } from "lucide-react";

const appointments = [
  {
    id: "RDV-001",
    time: "09:00",
    date: "2024-01-25",
    title: "Rendez-vous client - Martin Dubois",
    type: "client",
    location: "Bureau",
    commercial: "Sophie Commercial",
    client: "Martin Dubois",
    status: "confirmé",
    description: "Présentation des nouveaux produits d'assurance vie et discussion sur les besoins du client en matière de protection familiale."
  },
  {
    id: "RDV-002",
    time: "11:30",
    date: "2024-01-25",
    title: "Expertise sinistre auto",
    type: "expertise",
    location: "15 Rue de Rivoli, Paris",
    commercial: "Marc Vendeur",
    client: "Expertise véhicule",
    status: "en cours",
    description: "Évaluation des dommages suite à un accident de la route. Rencontre avec l'expert et le client pour constater les dégâts."
  }
];

const getEventTypeColor = (type: string) => {
  switch (type) {
    case "client": return "bg-primary/10 text-primary border-primary/20";
    case "expertise": return "bg-orange-100 text-orange-800 border-orange-200";
    case "lead": return "bg-green-100 text-green-800 border-green-200";
    case "signature": return "bg-purple-100 text-purple-800 border-purple-200";
    case "interne": return "bg-blue-100 text-blue-800 border-blue-200";
    case "formation": return "bg-cyan-100 text-cyan-800 border-cyan-200";
    case "prospection": return "bg-pink-100 text-pink-800 border-pink-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "confirmé": return "bg-green-100 text-green-800 border-green-200";
    case "en cours": return "bg-blue-100 text-blue-800 border-blue-200";
    case "reporté": return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "annulé": return "bg-red-100 text-red-800 border-red-200";
    case "terminé": return "bg-gray-100 text-gray-800 border-gray-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export default function AppointmentDetail() {
  const { id } = useParams();
  const appointment = appointments.find(a => a.id === id);

  if (!appointment) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Rendez-vous non trouvé</h1>
        <Link to="/schedule">
          <Button variant="outline">Retour à l'agenda</Button>
        </Link>
      </div>
    );
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/schedule">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">{appointment.title}</h1>
            <p className="text-muted-foreground">Détails du rendez-vous</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Link to={`/schedule/${id}/edit`}>
            <Button variant="outline">
              <Edit className="w-4 h-4 mr-2" />
              Modifier
            </Button>
          </Link>
          <Button className="bg-gradient-primary shadow-green hover:shadow-glow">
            <Phone className="w-4 h-4 mr-2" />
            Appeler
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>Informations générales</span>
                </CardTitle>
                <div className="flex space-x-2">
                  <Badge variant="outline" className={getEventTypeColor(appointment.type)}>
                    {appointment.type}
                  </Badge>
                  <Badge variant="outline" className={getStatusColor(appointment.status)}>
                    {appointment.status}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Date</p>
                    <p className="font-semibold text-foreground">{formatDate(appointment.date)}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Heure</p>
                    <p className="font-semibold text-foreground">{appointment.time}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Lieu</p>
                    <p className="font-semibold text-foreground">{appointment.location}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Commercial responsable</p>
                    <p className="font-semibold text-foreground">{appointment.commercial}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Description */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle>Description et objectifs</CardTitle>
              <CardDescription>Détails et notes sur ce rendez-vous</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {appointment.description || "Aucune description fournie pour ce rendez-vous."}
              </p>
            </CardContent>
          </Card>

          {/* Actions Timeline */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle>Actions et suivi</CardTitle>
              <CardDescription>Historique des interactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div>
                    <p className="font-medium text-foreground">Rendez-vous créé</p>
                    <p className="text-sm text-muted-foreground">Il y a 2 jours</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <p className="font-medium text-foreground">Confirmation reçue</p>
                    <p className="text-sm text-muted-foreground">Hier</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <p className="font-medium text-foreground">Rappel envoyé</p>
                    <p className="text-sm text-muted-foreground">Ce matin</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Client Info */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle>Client/Prospect</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Nom</p>
                <p className="font-semibold text-foreground">{appointment.client}</p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Phone className="w-4 h-4 mr-1" />
                  Appeler
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Mail className="w-4 h-4 mr-1" />
                  Email
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Status Actions */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle>Changer le statut</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start" size="sm">
                Marquer comme terminé
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                Reporter
              </Button>
              <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700" size="sm">
                Annuler
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle>Actions rapides</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                Planifier un suivi
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <MapPin className="w-4 h-4 mr-2" />
                Itinéraire
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Users className="w-4 h-4 mr-2" />
                Inviter d'autres participants
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
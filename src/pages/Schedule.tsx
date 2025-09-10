import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Calendar, Clock, Plus, Search, Users, MapPin, Phone, Mail } from "lucide-react";

const todayEvents = [
  {
    id: "RDV-001",
    time: "09:00",
    title: "Rendez-vous client - Martin Dubois",
    type: "client",
    location: "Bureau",
    commercial: "Sophie Commercial",
    status: "confirmé"
  },
  {
    id: "RDV-002",
    time: "11:30",
    title: "Expertise sinistre auto",
    type: "expertise",
    location: "15 Rue de Rivoli, Paris",
    commercial: "Marc Vendeur",
    status: "en cours"
  },
  {
    id: "RDV-003",
    time: "14:00",
    title: "Présentation produit - Nouveau lead",
    type: "lead",
    location: "Visioconférence",
    commercial: "Sophie Commercial",
    status: "confirmé"
  },
  {
    id: "RDV-004",
    time: "16:30",
    title: "Réunion équipe commerciale",
    type: "interne",
    location: "Salle de réunion A",
    commercial: "Direction",
    status: "confirmé"
  }
];

const upcomingEvents = [
  {
    id: "RDV-005",
    date: "2024-01-26",
    time: "10:00",
    title: "Signature contrat - Claire Bernard",
    type: "signature",
    commercial: "Marc Vendeur"
  },
  {
    id: "RDV-006",
    date: "2024-01-26",
    time: "15:00",
    title: "Formation nouveaux produits",
    type: "formation",
    commercial: "Formation"
  },
  {
    id: "RDV-007",
    date: "2024-01-27",
    time: "09:30",
    title: "Prospection téléphonique",
    type: "prospection",
    commercial: "Équipe commerciale"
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
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export default function Schedule() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredEvents = [...todayEvents, ...upcomingEvents].filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.commercial.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Agenda</h1>
          <p className="text-muted-foreground">Planifiez et suivez vos rendez-vous et activités</p>
        </div>
        <Link to={"/schedule/add"}>
        <Button className="bg-gradient-primary shadow-green hover:shadow-glow">
          <Plus className="w-4 h-4 mr-2" />
          Nouveau rendez-vous
        </Button>
        </Link>
      </div>

      {/* Search */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardContent className="p-6">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Rechercher un événement..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-background"
            />
          </div>
        </CardContent>
      </Card>

      {/* Today's Schedule */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-primary" />
                <span>Aujourd'hui - {new Date().toLocaleDateString('fr-FR', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </CardTitle>
              <CardDescription>{todayEvents.length} événement(s) programmé(s)</CardDescription>
            </div>
            <Button variant="outline" className="border-primary/20 hover:bg-primary/5">
              Voir calendrier
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {todayEvents.map((event) => (
            <div key={event.id} className="flex items-center space-x-4 p-4 bg-background rounded-lg border hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-12 h-12 bg-gradient-primary text-primary-foreground rounded-full">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-center min-w-[60px]">
                  <div className="text-lg font-bold text-foreground">{event.time}</div>
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-semibold text-foreground">{event.title}</h3>
                  <Badge variant="outline" className={getEventTypeColor(event.type)}>
                    {event.type}
                  </Badge>
                  <Badge variant="outline" className={getStatusColor(event.status)}>
                    {event.status}
                  </Badge>
                </div>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{event.commercial}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Phone className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Mail className="w-4 h-4" />
                </Button>
                <Link to={`/schedule/${event?.id}/edit`}>
                  <Button variant="outline" size="sm">
                    Modifier
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Upcoming Events */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            <span>Prochains événements</span>
          </CardTitle>
          <CardDescription>Planification des prochains jours</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="flex items-center space-x-4 p-4 bg-background rounded-lg border hover:shadow-md transition-shadow">
              <div className="text-center min-w-[80px]">
                <div className="text-sm text-muted-foreground">
                  {new Date(event.date).toLocaleDateString('fr-FR', { weekday: 'short' })}
                </div>
                <div className="text-lg font-bold text-foreground">
                  {new Date(event.date).getDate()}
                </div>
                <div className="text-sm font-medium text-primary">{event.time}</div>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-semibold text-foreground">{event.title}</h3>
                  <Badge variant="outline" className={getEventTypeColor(event.type)}>
                    {event.type}
                  </Badge>
                </div>
                <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>{event.commercial}</span>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Link to={`/schedule/${event?.id}`}>
                <Button variant="outline" size="sm">
                  Détails
                </Button>
                </Link>
                <Link to={`/schedule/${event?.id}/edit`}>
                <Button variant="outline" size="sm">
                  Modifier
                </Button>
                </Link>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-primary">{todayEvents.length}</div>
            <p className="text-sm text-muted-foreground">RDV aujourd'hui</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-primary">{upcomingEvents.length}</div>
            <p className="text-sm text-muted-foreground">RDV à venir</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-primary">
              {todayEvents.filter(e => e.status === "confirmé").length}
            </div>
            <p className="text-sm text-muted-foreground">Confirmés</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-primary">
              {todayEvents.filter(e => e.status === "en cours").length}
            </div>
            <p className="text-sm text-muted-foreground">En cours</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
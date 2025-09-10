import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MapPin, Phone, Mail, Star, Users, Building, Clock, Calendar } from "lucide-react";
import { useEffect, useState } from "react";
import api from "@/lib/axios";

const hospitals = [
  {
    id: "HOP-001",
    nom: "Hôpital Saint-Louis",
    type: "CHU",
    specialites: ["Cardiologie", "Neurologie", "Oncologie"],
    adresse: "1 Avenue Claude Vellefaux, 75010 Paris",
    telephone: "01 42 49 49 49",
    email: "contact@hopital-saint-louis.fr",
    conventionnement: "Complet",
    note: 4.8,
    litsDisponibles: 850,
    urgences24h: true,
    partenaireDePuis: "2020-01-15"
  },
  {
    id: "HOP-002",
    nom: "Clinique de la Muette",
    type: "Clinique privée",
    specialites: ["Chirurgie esthétique", "Orthopédie", "Ophtalmologie"],
    adresse: "40 Rue Nicolo, 75016 Paris",
    telephone: "01 44 96 60 60",
    email: "info@clinique-muette.fr",
    conventionnement: "Partiel",
    note: 4.6,
    litsDisponibles: 120,
    urgences24h: false,
    partenaireDePuis: "2019-03-22"
  }
];

const getConventionnementColor = (type: string) => {
  switch (type) {
    case "Complet": return "bg-primary/10 text-primary border-primary/20";
    case "Partiel": return "bg-amber-100 text-amber-800 border-amber-200";
    case "Non conventionné": return "bg-red-100 text-red-800 border-red-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "CHU": return "bg-blue-100 text-blue-800 border-blue-200";
    case "Clinique privée": return "bg-purple-100 text-purple-800 border-purple-200";
    case "Hôpital public": return "bg-green-100 text-green-800 border-green-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export default function HospitalDetail() {
  const { id } = useParams();
  const [hospital, setHospital] = useState([]);
  console.log(hospital);

  useEffect(()=>{
    const getHospital = async () => {
      await api.get('hospitals/hospitals/'+id)
      .then((res)=>{
        setHospital(res?.data)
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    getHospital();
  }, []); 

  if (!hospital) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Hôpital non trouvé</h1>
        <Link to="/hospitals">
          <Button variant="outline">Retour à la liste</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/hospitals">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">{hospital?.name}</h1>
            <p className="text-muted-foreground">Détails de l'établissement partenaire</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Link to={`/hospitals/${id}/edit`}>
            <Button variant="outline">Modifier</Button>
          </Link>
          {/* <Button className="bg-gradient-primary shadow-green hover:shadow-glow">
            <Phone className="w-4 h-4 mr-2" />
            Contacter
          </Button> */}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Building className="w-5 h-5 text-primary" />
                <span>Informations générales</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Type d'établissement</p>
                  <Badge variant="outline" className={getTypeColor(hospital?.type)}>
                    {hospital?.type==='public'&&'Publique'}
                    {hospital?.type==='private'&&'Privé'}
                  </Badge>
                </div>
                {/* <div>
                  <p className="text-sm text-muted-foreground">Spécialités</p>
                  <Badge variant="outline" className={getConventionnementColor(hospital?.conventionnement)}>
                    {hospital?.speciality}
                  </Badge>
                </div> */}
                {/* <div>
                  <p className="text-sm text-muted-foreground">Note</p>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-amber-500" />
                    <span className="font-semibold text-foreground">{hospital?.note}</span>
                  </div>
                </div> */}
                <div>
                  <p className="text-sm text-muted-foreground">Partenaire depuis</p>
                  <p className="font-semibold text-foreground">
                    {new Date(hospital?.contract_start_date).getFullYear()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-primary" />
                <span>Contact</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Adresse</p>
                  <p className="font-medium text-foreground">{hospital?.address}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Numéro de téléphone</p>
                  <p className="font-medium text-foreground">{hospital?.phone}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium text-foreground">{hospital?.email}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Specialties */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle>Spécialités médicales</CardTitle>
              <CardDescription>Services et départements disponibles</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {hospital?.speciality?.split(',')?.map((spec, index) => (
                  <Badge key={index} variant="outline" className="text-sm">
                    {spec}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Capacity Stats */}
          {/* <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-primary" />
                <span>Capacité</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">{hospital?.litsDisponibles}</div>
                <p className="text-sm text-muted-foreground">Lits disponibles</p>
              </div>
              <div className="text-center">
                {hospital?.urgences24h ? (
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <Clock className="w-3 h-3 mr-1" />
                    Urgences 24h/24
                  </Badge>
                ) : (
                  <Badge variant="outline" className="bg-gray-50 text-gray-700">
                    Pas d'urgences 24h/24
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card> */}

          {/* Partnership */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-primary" />
                <span>Partenariat</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Début du partenariat</p>
                <p className="font-semibold text-foreground">
                  {new Date(hospital?.contract_start_date).toLocaleDateString('fr-FR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Durée</p>
                <p className="font-semibold text-foreground">
                  {/* {Math.floor((new Date().getTime() - new Date(hospital?.contract_start_date).getTime()) / (1000 * 60 * 60 * 24 * 365))} années */}
                  {new Date(hospital?.contract_end_date).toLocaleDateString('fr-FR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle>Actions rapides</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Phone className="w-4 h-4 mr-2" />
                Appeler l'hôpital
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Mail className="w-4 h-4 mr-2" />
                Envoyer un email
              </Button>
              {/* <Button variant="outline" className="w-full justify-start">
                <MapPin className="w-4 h-4 mr-2" />
                Voir sur la carte
              </Button> */}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
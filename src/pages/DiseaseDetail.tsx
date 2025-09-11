import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Heart, Brain, Eye, Bone, Activity, Stethoscope, Euro, Clock, Users } from "lucide-react";
import { useEffect, useState } from "react";
import api from "@/lib/axios";

const diseases = [
  {
    id: "MAL-001",
    nom: "Maladies cardiovasculaires",
    categorie: "Cardiologie",
    couverture: "Complète",
    plafond: "100,000€",
    franchise: "200€",
    delaiCarence: "6 mois",
    remboursement: "100%",
    specialistes: ["Cardiologue", "Chirurgien cardiaque"],
    icon: "Heart",
    description: "Infarctus, AVC, insuffisance cardiaque, arythmies"
  },
  {
    id: "MAL-002",
    nom: "Cancer et tumeurs",
    categorie: "Oncologie",
    couverture: "Complète",
    plafond: "200,000€",
    franchise: "0€",
    delaiCarence: "12 mois",
    remboursement: "100%",
    specialistes: ["Oncologue", "Chirurgien", "Radiothérapeute"],
    icon: "Activity",
    description: "Tous types de cancers, chimiothérapie, radiothérapie"
  }
];

const getCouvertureColor = (type: string) => {
  switch (type) {
    case "Complète": return "bg-primary/10 text-primary border-primary/20";
    case "Partielle": return "bg-amber-100 text-amber-800 border-amber-200";
    case "Limitée": return "bg-red-100 text-red-800 border-red-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

const getCategorieColor = (categorie: string) => {
  switch (categorie) {
    case "Cardiologie": return "bg-red-100 text-red-800 border-red-200";
    case "Oncologie": return "bg-purple-100 text-purple-800 border-purple-200";
    case "Neurologie": return "bg-blue-100 text-blue-800 border-blue-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

const getIcon = (iconName: string) => {
  const icons = {
    Heart: Heart,
    Brain: Brain,
    Eye: Eye,
    Bone: Bone,
    Activity: Activity,
    Stethoscope: Stethoscope
  };
  return icons[iconName as keyof typeof icons] || Activity;
};

export default function DiseaseDetail() {
  const { id } = useParams();
  const [disease, setDisease] = useState([]);
  console.log(disease);

  useEffect(()=>{
    const getDisease = async () => {
      await api.get('hospitals/diseases/'+id)
      .then((res)=>{
        setDisease(res?.data)
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    getDisease();
  }, []); 

  if (!disease) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Couverture non trouvée</h1>
        <Link to="/diseases">
          <Button variant="outline">Retour à la liste</Button>
        </Link>
      </div>
    );
  }

  const IconComponent = getIcon(disease?.icon);

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/diseases">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour
            </Button>
          </Link>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
              <IconComponent className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{disease?.name}</h1>
              <p className="text-muted-foreground">Détails de la couverture médicale</p>
            </div>
          </div>
        </div>
        <div className="flex space-x-2">
          <Link to={`/diseases/${id}/edit`}>
            <Button variant="outline">Modifier</Button>
          </Link>
          <Button className="bg-gradient-primary shadow-green hover:shadow-glow">
            Demander un devis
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
                <CardTitle>Informations générales</CardTitle>
                <div className="flex space-x-2">
                  <Badge variant="outline" className={getCategorieColor(disease?.category)}>
                    {disease?.category}
                  </Badge>
                  <Badge variant="outline" className={getCouvertureColor(disease?.coverage_type)}>
                    {disease?.coverage_type}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Description des pathologies couvertes</h3>
                <p className="text-muted-foreground">{disease?.description}</p>
              </div>
            </CardContent>
          </Card>

          {/* Coverage Details */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Euro className="w-5 h-5 text-primary" />
                <span>Détails financiers</span>
              </CardTitle>
              <CardDescription>Conditions de remboursement et plafonds</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-4 bg-background rounded-lg border">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Plafond de remboursement</span>
                      <span className="text-2xl font-bold text-primary">{disease?.coverage_limit} $</span>
                    </div>
                  </div>
                  {/* <div className="p-4 bg-background rounded-lg border">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Taux de remboursement</span>
                      <span className="text-2xl font-bold text-green-600">{disease?.remboursement}</span>
                    </div>
                  </div> */}
                </div>
                {/* <div className="space-y-4">
                  <div className="p-4 bg-background rounded-lg border">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Franchise</span>
                      <span className="text-xl font-semibold text-foreground">{disease?.franchise}</span>
                    </div>
                  </div>
                  <div className="p-4 bg-background rounded-lg border">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Délai de carence</span>
                      <span className="text-xl font-semibold text-foreground">{disease?.delaiCarence}</span>
                    </div>
                  </div>
                </div> */}
              </div>
            </CardContent>
          </Card>

          {/* Specialists */}
          {/* <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-primary" />
                <span>Spécialistes médicaux</span>
              </CardTitle>
              <CardDescription>Professionnels de santé spécialisés dans cette pathologie</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {disease?.specialistes.map((spec, index) => (
                  <Badge key={index} variant="outline" className="text-sm px-3 py-1">
                    {spec}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card> */}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle>Résumé</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-3 bg-background rounded-lg">
                <div className="text-lg font-bold text-primary">{disease?.coverage_type}</div>
                <p className="text-xs text-muted-foreground">Type de couverture</p>
              </div>
              {/* <div className="text-center p-3 bg-background rounded-lg">
                <div className="text-lg font-bold text-green-600">{disease?.remboursement}</div>
                <p className="text-xs text-muted-foreground">Taux remboursement</p>
              </div> */}
              <div className="text-center p-3 bg-background rounded-lg">
                <div className="text-lg font-bold text-foreground">{disease?.coverage_limit} $</div>
                <p className="text-xs text-muted-foreground">Plafond</p>
              </div>
            </CardContent>
          </Card>

          {/* Important Notice */}
          {/* <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-amber-600" />
                <span>À retenir</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-amber-800">
                  <strong>Délai de carence:</strong> {disease?.delaiCarence}
                </p>
                <p className="text-amber-700 text-xs mt-1">
                  Aucun remboursement pendant cette période
                </p>
              </div>
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-blue-800">
                  <strong>Franchise:</strong> {disease?.franchise}
                </p>
                <p className="text-blue-700 text-xs mt-1">
                  Montant restant à votre charge
                </p>
              </div>
            </CardContent>
          </Card> */}

          {/* Actions */}
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full">
                Demander un devis
              </Button>
              <Button variant="outline" className="w-full">
                Contacter un expert
              </Button>
              <Button variant="outline" className="w-full">
                Documentation PDF
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
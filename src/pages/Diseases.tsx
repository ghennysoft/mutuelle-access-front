import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Heart, Brain, Eye, Bone, Activity, Stethoscope } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
  },
  {
    id: "MAL-003",
    nom: "Maladies neurologiques",
    categorie: "Neurologie",
    couverture: "Partielle",
    plafond: "75,000€",
    franchise: "300€",
    delaiCarence: "9 mois",
    remboursement: "80%",
    specialistes: ["Neurologue", "Neurochirurgien"],
    icon: "Brain",
    description: "Sclérose en plaques, épilepsie, Parkinson, Alzheimer"
  },
  {
    id: "MAL-004",
    nom: "Troubles ophtalmologiques",
    categorie: "Ophtalmologie",
    couverture: "Complète",
    plafond: "25,000€",
    franchise: "150€",
    delaiCarence: "3 mois",
    remboursement: "90%",
    specialistes: ["Ophtalmologue", "Chirurgien ophtalmique"],
    icon: "Eye",
    description: "Cataracte, glaucome, dégénérescence maculaire, rétinopathie"
  },
  {
    id: "MAL-005",
    nom: "Maladies orthopédiques",
    categorie: "Orthopédie",
    couverture: "Complète",
    plafond: "50,000€",
    franchise: "250€",
    delaiCarence: "6 mois",
    remboursement: "85%",
    specialistes: ["Orthopédiste", "Rhumatologue", "Kinésithérapeute"],
    icon: "Bone",
    description: "Arthrose, fractures, prothèses, hernies discales"
  },
  {
    id: "MAL-006",
    nom: "Maladies respiratoires",
    categorie: "Pneumologie",
    couverture: "Partielle",
    plafond: "40,000€",
    franchise: "200€",
    delaiCarence: "6 mois",
    remboursement: "75%",
    specialistes: ["Pneumologue", "Allergologue"],
    icon: "Stethoscope",
    description: "Asthme, BPCO, pneumonie, apnée du sommeil"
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
    case "Ophtalmologie": return "bg-green-100 text-green-800 border-green-200";
    case "Orthopédie": return "bg-orange-100 text-orange-800 border-orange-200";
    case "Pneumologie": return "bg-cyan-100 text-cyan-800 border-cyan-200";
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

export default function Diseases() {
  const [searchTerm, setSearchTerm] = useState("");
  const [diseases, setDiseases] = useState([]);
  console.log(diseases);

  useEffect(()=>{
    const getDiseases = async () => {
      await api.get('hospitals/diseases/')
      .then((res)=>{
        setDiseases(res?.data?.results)
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    getDiseases();
  }, []);

  const filteredDiseases = diseases.filter(disease =>
    disease?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    disease?.category?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    disease?.description?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  // const totalPlafond = diseases.reduce((sum, disease) => 
  //   sum + parseFloat(disease?.plafond.replace(/[€,]/g, '')), 0
  // );
  // const completeCoverage = diseases.filter(d => d.couverture === "Complète").length;
  // const averageReimbursement = diseases.reduce((sum, d) => 
  //   sum + parseInt(d.remboursement.replace('%', '')), 0
  // ) / diseases.length;

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Types de maladies couvertes</h1>
          <p className="text-muted-foreground">Couverture médicale et conditions de prise en charge</p>
        </div>
        <Link to={"/diseases/add"}>
          <Button className="bg-gradient-primary shadow-green hover:shadow-glow">
            <Plus className="w-4 h-4 mr-2" />
            Ajouter une couverture
          </Button>
        </Link>
      </div>

      {/* Search */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardContent className="p-6">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Rechercher une maladie..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-background"
            />
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-primary" />
              <div>
                <div className="text-2xl font-bold text-primary">{diseases.length}</div>
                <p className="text-sm text-muted-foreground">Types couverts</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-green-600" />
              <div>
                <div className="text-2xl font-bold text-primary">{completeCoverage}</div>
                <p className="text-sm text-muted-foreground">Couverture complète</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Stethoscope className="w-5 h-5 text-blue-600" />
              <div>
                <div className="text-2xl font-bold text-primary">
                  {totalPlafond.toLocaleString()}€
                </div>
                <p className="text-sm text-muted-foreground">Plafond total</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Eye className="w-5 h-5 text-amber-600" />
              <div>
                <div className="text-2xl font-bold text-primary">{averageReimbursement.toFixed(0)}%</div>
                <p className="text-sm text-muted-foreground">Remboursement moyen</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div> */}

      {/* Disease Categories Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDiseases.map((disease) => {
          const IconComponent = getIcon(disease?.icon);
          return (
            <Card key={disease?.id} className="bg-gradient-secondary border-0 shadow-green hover:shadow-glow transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div> 
                      <CardTitle className="text-lg text-foreground">{disease?.name}</CardTitle>
                      <Badge variant="outline" className={getCategorieColor(disease?.categorie)}>
                        {disease?.category}
                      </Badge>
                    </div>
                  </div>
                  <Badge variant="outline" className={getCouvertureColor(disease?.couverture)}>
                    {disease?.coverage_type}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{disease?.description}</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Plafond</p>
                    <p className="font-semibold text-primary">{disease?.coverage_limit} $</p>
                  </div>
                  {/* <div>
                    <p className="text-muted-foreground">Remboursement</p>
                    <p className="font-semibold text-green-600">{disease?.remboursement}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Franchise</p>
                    <p className="font-medium text-foreground">{disease?.franchise}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Délai carence</p>
                    <p className="font-medium text-foreground">{disease?.delaiCarence}</p>
                  </div> */}
                </div>

                {/* <div>
                  <p className="text-sm text-muted-foreground mb-2">Spécialistes</p>
                  <div className="flex flex-wrap gap-1">
                    {disease?.specialistes.map((spec, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {spec}
                      </Badge>
                    ))}
                  </div>
                </div> */}

                <div className="flex space-x-2 pt-2">
                  <Link to={`/diseases/${disease?.id}`}>
                    <Button variant="outline" size="sm" className="flex-1">
                      Détails
                    </Button>
                  </Link>
                  <Link to={`/diseases/${disease?.id}/edit`}>
                    <Button variant="outline" size="sm" className="flex-1">
                      Modifier
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
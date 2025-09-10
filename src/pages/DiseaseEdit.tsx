import { useParams, useNavigate } from "react-router-dom";
import DiseaseForm from "@/components/forms/disease-form";

// Données d'exemple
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
  }
];

interface DiseaseFormData {
  nom: string;
  categorie: string;
  couverture: string;
  plafond: string;
  franchise: string;
  delaiCarence: string;
  remboursement: string;
  specialistes: string[];
  icon: string;
  description: string;
}

export default function DiseaseEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const disease = diseases.find(d => d.id === id);

  if (!disease) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Couverture non trouvée</h1>
        <button onClick={() => navigate("/diseases")} className="text-primary hover:underline">
          Retour à la liste
        </button>
      </div>
    );
  }

  const handleSubmit = async (data: DiseaseFormData) => {
    // Simuler la modification de la couverture
    console.log("Modification couverture maladie:", { id, ...data });
    
    // Rediriger vers les détails ou la liste
    navigate(`/diseases/${id}`);
  };

  const handleCancel = () => {
    navigate(`/diseases/${id}`);
  };

  return (
    <DiseaseForm
      initialData={disease}
      onSubmit={handleSubmit}
      onCancel={handleCancel}
      isEditing={true}
    />
  );
}
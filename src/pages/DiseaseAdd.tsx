import { useNavigate } from "react-router-dom";
import DiseaseForm from "@/components/forms/disease-form";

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

export default function DiseaseAdd() {
  const navigate = useNavigate();

  const handleSubmit = async (data: DiseaseFormData) => {
    // Simuler l'ajout de la couverture maladie
    console.log("Ajout couverture maladie:", data);
    
    // Rediriger vers la liste des maladies
    navigate("/diseases");
  };

  const handleCancel = () => {
    navigate("/diseases");
  };

  return (
    <DiseaseForm
      onSubmit={handleSubmit}
      onCancel={handleCancel}
      isEditing={false}
    />
  );
}
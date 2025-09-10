import { useNavigate } from "react-router-dom";
import HospitalForm from "@/components/forms/hospital-form";

interface HospitalFormData {
  nom: string;
  type: string;
  adresse: string;
  telephone: string;
  email: string;
  conventionnement: string;
  litsDisponibles: number;
  urgences24h: boolean;
  specialites: string[];
}

export default function HospitalAdd() {
  const navigate = useNavigate();

  const handleSubmit = async (data: HospitalFormData) => {
    // Simuler l'ajout de l'hôpital
    console.log("Ajout hôpital:", data);
    
    // Rediriger vers la liste des hôpitaux
    navigate("/hospitals");
  };

  const handleCancel = () => {
    navigate("/hospitals");
  };

  return (
    <HospitalForm
      onSubmit={handleSubmit}
      onCancel={handleCancel}
      isEditing={false}
    />
  );
}
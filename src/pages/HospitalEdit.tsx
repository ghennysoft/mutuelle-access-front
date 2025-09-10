import { useParams, useNavigate } from "react-router-dom";
import HospitalForm from "@/components/forms/hospital-form";

// Données d'exemple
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
    litsDisponibles: 850,
    urgences24h: true,
    partenaireDePuis: "2020-01-15"
  }
];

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

export default function HospitalEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const hospital = hospitals.find(h => h.id === id);

  if (!hospital) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Hôpital non trouvé</h1>
        <button onClick={() => navigate("/hospitals")} className="text-primary hover:underline">
          Retour à la liste
        </button>
      </div>
    );
  }

  const handleSubmit = async (data: HospitalFormData) => {
    // Simuler la modification de l'hôpital
    console.log("Modification hôpital:", { id, ...data });
    
    // Rediriger vers les détails ou la liste
    navigate(`/hospitals/${id}`);
  };

  const handleCancel = () => {
    navigate(`/hospitals/${id}`);
  };

  return (
    <HospitalForm
      initialData={hospital}
      onSubmit={handleSubmit}
      onCancel={handleCancel}
      isEditing={true}
    />
  );
}
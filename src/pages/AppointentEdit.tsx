import { useParams, useNavigate } from "react-router-dom";
import AppointmentForm from "@/components/forms/appointment-form";

// Données d'exemple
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
  }
];

interface AppointmentFormData {
  title: string;
  type: string;
  date: string;
  time: string;
  location: string;
  commercial: string;
  client: string;
  description: string;
  status: string;
}

export default function AppointmentEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const appointment = appointments.find(a => a.id === id);

  if (!appointment) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Rendez-vous non trouvé</h1>
        <button onClick={() => navigate("/schedule")} className="text-primary hover:underline">
          Retour à l'agenda
        </button>
      </div>
    );
  }

  const handleSubmit = async (data: AppointmentFormData) => {
    // Simuler la modification du rendez-vous
    console.log("Modification rendez-vous:", { id, ...data });
    
    // Rediriger vers les détails ou l'agenda
    navigate(`/schedule/${id}`);
  };

  const handleCancel = () => {
    navigate(`/schedule/${id}`);
  };

  return (
    <AppointmentForm
      initialData={appointment}
      onSubmit={handleSubmit}
      onCancel={handleCancel}
      isEditing={true}
    />
  );
}
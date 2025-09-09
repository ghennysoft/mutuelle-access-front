import { useNavigate } from "react-router-dom";
import AppointmentForm from "@/components/forms/appointment-form";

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

export default function AppointmentAdd() {
  const navigate = useNavigate();

  const handleSubmit = async (data: AppointmentFormData) => {
    // Simuler l'ajout du rendez-vous
    console.log("Ajout rendez-vous:", data);
    
    // Rediriger vers l'agenda
    navigate("/schedule");
  };

  const handleCancel = () => {
    navigate("/schedule");
  };

  return (
    <AppointmentForm
      onSubmit={handleSubmit}
      onCancel={handleCancel}
      isEditing={false}
    />
  );
}
import { useParams } from "react-router-dom";
import ClientForm from "@/components/forms/client-form";

// Mock data - normally from API
const mockClientData = {
  nom: "Dubois",
  prenom: "Martin",
  email: "martin.dubois@email.com",
  telephone: "06 12 34 56 78",
  adresse: "15 rue de la République, 75001 Paris",
  dateNaissance: "1985-03-15",
  typeClient: "particulier",
  notes: "Client fidèle depuis 2023, très satisfait de nos services."
};

export default function ClientEdit() {
  const { id } = useParams();
  
  return (
    <ClientForm 
      initialData={mockClientData}
      isEdit={true}
    />
  );
}
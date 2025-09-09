import { useParams } from "react-router-dom";
import PolicyForm from "@/components/forms/policy-form";

// Mock data - normally from API
const mockPolicyData = {
  client: "martin-dubois",
  type: "Auto",
  numero: "AUTO-2024-001",
  prime: "1,250€",
  coverage: "Tous risques",
  debut: "2024-01-01",
  fin: "2024-12-31",
  statut: "Active",
  details: "Police standard avec extension bris de glace incluse."
};

export default function PolicyEdit() {
  const { id } = useParams();
  
  return (
    <PolicyForm 
      initialData={mockPolicyData}
      isEdit={true}
    />
  );
}
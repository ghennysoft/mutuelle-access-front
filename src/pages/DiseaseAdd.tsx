import { useNavigate } from "react-router-dom";
import DiseaseForm from "@/components/forms/disease-form";
import { useState } from "react";
import api from "@/lib/axios";
import { toast } from "sonner";

interface DiseaseFormData {
  name: string;
  icon: string;
  category: string;
  description: string;
  coverage_type: string;
  coverage_limit: string;
}

export default function DiseaseAdd() {
  const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: DiseaseFormData) => {
    setIsLoading(true)
    console.log(data);
    try {
      // Simuler l'appel API
      const resp = await api.post("hospitals/diseases/", data)
      console.log({resp});
      
      // toast.success("Hôpital créé avec succès!")
      navigate("/diseases")
      setIsLoading(false)
    } catch (error) {
      console.log({error});
      setIsLoading(false)
    }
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
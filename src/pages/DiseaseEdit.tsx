import { useParams, useNavigate } from "react-router-dom";
import DiseaseForm from "@/components/forms/disease-form";
import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { toast } from "sonner";


interface DiseaseFormData {
  name: string;
  icon: string;
  coverage_type: string;
  coverage_limit: number;
  category: string;
  description: string;
}

export default function DiseaseEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [disease, setDisease] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(()=>{
    const getDisease = async () => {
      await api.get('hospitals/diseases/'+id)
      .then((res)=>{
        setDisease(res?.data)
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    getDisease();
  }, []); 
  
  if (!disease) return <div>Chargement...</div>;

  const handleSubmit = async (data: DiseaseFormData) => {
    try {
      const resp = await api.put("hospitals/diseases/"+id+'/', data)
      toast.success("Maladie couverte modifiée avec succès!")
      navigate(`/diseases/${id}`)
      setIsLoading(false)
    } catch (error) {
      console.log({error});
      toast.success("Une erreur est survenu!")
      setIsLoading(false)
    }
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
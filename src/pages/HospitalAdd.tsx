import { useNavigate } from "react-router-dom";
import HospitalForm from "@/components/forms/hospital-form";
import { useState } from "react";
import { toast } from "sonner";
import api from "@/lib/axios";

interface HospitalFormData {
  name: string;
  type: string;
  address: string;
  speciality: string;
  phone: string;
  email: string;
  contract_start_date: string;
  contract_end_date: string;
}

export default function HospitalAdd() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: HospitalFormData) => {
    setIsLoading(true)
    console.log(data);
    try {
      // Simuler l'appel API
      const resp = await api.post("hospitals/hospitals/", data)
      console.log({resp});
      
      toast.success("Hôpital créé avec succès!")
      navigate("/hospitals")
      setIsLoading(false)
    } catch (error) {
      console.log({error});
      setIsLoading(false)
    }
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
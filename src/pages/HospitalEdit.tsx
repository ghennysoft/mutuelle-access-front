import { useParams, useNavigate } from "react-router-dom";
import HospitalForm from "@/components/forms/hospital-form";
import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { toast } from "sonner";

// Données d'exemple
// const hospitals = [
//   {
//     id: "HOP-001",
//     nom: "Hôpital Saint-Louis",
//     type: "CHU",
//     specialites: ["Cardiologie", "Neurologie", "Oncologie"],
//     adresse: "1 Avenue Claude Vellefaux, 75010 Paris",
//     telephone: "01 42 49 49 49",
//     email: "contact@hopital-saint-louis.fr",
//     conventionnement: "Complet",
//     litsDisponibles: 850,
//     urgences24h: true,
//     partenaireDePuis: "2020-01-15"
//   }
// ];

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

export default function HospitalEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hospital, setHospital] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(()=>{
    const getHospital = async () => {
      await api.get('hospitals/hospitals/'+id)
      .then((res)=>{
        setHospital(res?.data)
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    getHospital();
  }, []); 
  
  if (!hospital) return <div>Chargement...</div>;

  // if (!hospital) {
  //   return (
  //     <div className="p-6 text-center">
  //       <h1 className="text-2xl font-bold text-foreground mb-4">Hôpital non trouvé</h1>
  //       <button onClick={() => navigate("/hospitals")} className="text-primary hover:underline">
  //         Retour à la liste
  //       </button>
  //     </div>
  //   );
  // }

  const handleSubmit = async (data: HospitalFormData) => {
    try {
      const resp = await api.put("hospitals/hospitals/"+id+'/', data)
      toast.success("Hôpital modifié avec succès!")
      navigate(`/hospitals/${id}`)
      setIsLoading(false)
    } catch (error) {
      console.log({error});
      setIsLoading(false)
    }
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
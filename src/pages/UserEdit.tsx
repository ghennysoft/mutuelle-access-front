import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "sonner"
import api from "@/lib/axios"
import { UserForm } from "@/components/forms/user-form"

export default function UserEdit() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [isLoading, setIsLoading] = useState(false)
  const [user, setUser] = useState(null);

  useEffect(()=>{
    const getUser = async () => {
      await api.get('auth/users/'+id)
      .then((res)=>{
        setUser(res?.data)
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    getUser();
  }, [id]); 

  const handleSubmit = async (data: any) => {
    console.log({USER_DATA: data});
    setIsLoading(true)

    // Préparer les données à envoyer
    const submitData = { ...data };
    
    // Ne pas inclure les champs de mot de passe s'ils sont vides
    if (!submitData.password) {
      delete submitData.password;
      delete submitData.confirmPassword;
    }
    try {
      const resp = await api.put('auth/users/'+id+'/', submitData);
      console.log({resp});
      
      toast.success("Utilisateur modifié avec succès!");
      navigate("/users/"+id)
    } catch (error) {
      toast.success("Une erreur est survenu!");
      console.log({error});
    } finally {
      setIsLoading(false)
    }
  }

  if (!user) return <div>Chargement...</div>;

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <UserForm 
        initialData={user}
        onSubmit={handleSubmit} 
        isLoading={isLoading} 
      />
    </div>
  )
}
import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "sonner"
import api from "@/lib/axios"
import { UserForm } from "@/components/forms/user-form"

export default function UserEdit() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [isLoading, setIsLoading] = useState(false)
  const [prospect, setProspect] = useState([]);

  useEffect(()=>{
    const getProspect = async () => {
      await api.get('auth/users/'+id)
      .then((res)=>{
        setProspect(res?.data)
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    getProspect();
  }, []); 

  const handleSubmit = async (data: any) => {
    setIsLoading(true)
    
    // Simuler l'appel API
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    toast.success("Utilisateur mis à jour avec succès!")
    navigate(`/users/${id}`)
    setIsLoading(false)
  }

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      {/* <div className="flex items-center gap-4 mb-6">
        <Link to={`/leads/${id}`}>
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Modifier le prospect</h1>
          <p className="text-muted-foreground">Lead {prospect.id}</p>
        </div>
      </div> */}

      <UserForm 
        initialData={prospect}
        onSubmit={handleSubmit} 
        isLoading={isLoading} 
      />
    </div>
  )
}
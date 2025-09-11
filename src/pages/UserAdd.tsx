import { Button } from "@/components/ui/button"
import { Link, useNavigate } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { useState } from "react"
import { UserForm } from "@/components/forms/user-form"
import api from "@/lib/axios"
import { toast } from "sonner"

export default function UserAdd() {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (data: any) => {
    setIsLoading(true)
    try {
      const resp = await api.post('auth/register/', data);
      console.log({resp});
      
      toast.success("Utilisateur créé avec succès!");
      navigate("/settings")
      setIsLoading(false)
    } catch (error) {
      toast.success("Une erreur est survenu!");
      console.log({error});
      setIsLoading(false)
    }
  }

  return (
    <>
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="flex items-center gap-4 mb-6">
        <Link to="/claims">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Ajouter un Utilisateur</h1>
          <p className="text-muted-foreground">Créer un nouvel utilisateur</p>
        </div>
      </div>

      <UserForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
    </>
  )
}
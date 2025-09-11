import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProspectForm } from "@/components/forms/lead-form"
import { toast } from "sonner"
import api from "@/lib/axios"

export default function LeadAdd() {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (data: any) => {
    setIsLoading(true)
    try {
      // Simuler l'appel API
      const resp = await api.post("prospects/prospects/", data)
      console.log({resp});
      
      toast.success("Prospect créé avec succès!")
      navigate("/leads")
      setIsLoading(false)
    } catch (error) {
      console.log({error});
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="flex items-center gap-4 mb-6">
        <Link to="/leads">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Nouveau Prospect</h1>
          <p className="text-muted-foreground">Ajouter un nouveau prospect dans le système</p>
        </div>
      </div>

      <ProspectForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  )
}
import { Button } from "@/components/ui/button"
import { Link, useNavigate } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { useState } from "react"
import { AgentForm } from "@/components/forms/agent-form"
import api from "@/lib/axios"
import { toast } from "sonner"

export default function AgentAdd() {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (data: any) => {
    setIsLoading(true)
    try {
      await api.post('auth/register/', data);
      toast.success("Agent créé avec succès!");
      navigate("/agents")
      setIsLoading(false)
    } catch (error) {
      toast.success("Une erreur est survenu!");
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="flex items-center gap-4 mb-6">
        <Link to="/agents">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Ajouter un manager</h1>
          {/* <p className="text-muted-foreground">Créer un nouvel agent</p> */}
        </div>
      </div>

      {/* <AgentForm onSubmit={handleSubmit} isLoading={isLoading} /> */}
      <AgentForm role="manager" />
    </div>
  )
}
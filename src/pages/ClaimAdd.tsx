import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ClaimForm } from "@/components/forms/claim-form"
import { toast } from "sonner"

export default function ClaimAdd() {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (data: any) => {
    setIsLoading(true)
    
    // Simuler l'appel API
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    toast.success("Sinistre créé avec succès!")
    navigate("/claims")
    setIsLoading(false)
  }

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="flex items-center gap-4 mb-6">
        <Link to="/claims">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Nouveau sinistre</h1>
          <p className="text-muted-foreground">Créer un nouveau sinistre dans le système</p>
        </div>
      </div>

      <ClaimForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  )
}
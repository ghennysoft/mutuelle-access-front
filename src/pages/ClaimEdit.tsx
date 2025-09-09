import { useState } from "react"
import { useNavigate, useParams, Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ClaimForm } from "@/components/forms/claim-form"
import { toast } from "sonner"

// Mock data
const mockClaim = {
  id: "CLM-2024-001",
  client: "Jean Dupont",
  policyNumber: "POL-2024-001",
  type: "Auto",
  status: "En cours",
  priority: "Haute",
  amount: 5000,
  description: "Accident de voiture impliquant un autre véhicule sur l'autoroute A6.",
  dateIncident: "2024-01-15",
}

export default function ClaimEdit() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (data: any) => {
    setIsLoading(true)
    
    // Simuler l'appel API
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    toast.success("Sinistre mis à jour avec succès!")
    navigate(`/claims/${id}`)
    setIsLoading(false)
  }

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="flex items-center gap-4 mb-6">
        <Link to={`/claims/${id}`}>
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Modifier le sinistre</h1>
          <p className="text-muted-foreground">Sinistre {mockClaim.id}</p>
        </div>
      </div>

      <ClaimForm 
        initialData={mockClaim}
        onSubmit={handleSubmit} 
        isLoading={isLoading} 
      />
    </div>
  )
}
import { Button } from "@/components/ui/button"
import { useParams, Link, useNavigate } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { useState } from "react"
import { AgentForm } from "@/components/forms/agent-form"
import api from "@/lib/axios"
import { toast } from "sonner"

const packages = [
  {
    id: "vita",
    name: "VITA",
    category: "Personnel",
    // couverture: "Complète",
    plafond: "100,00$",
    franchise: "200$",
    delaiCarence: "6 mois",
    // remboursement: "100%",
    // specialistes: ["Cardiologue", "Chirurgien cardiaque"],
    icon: "Heart",
    description: "Infarctus, AVC, insuffisance cardiaque, arythmies"
  },
  {
    id: "kimia",
    name: "Kimia",
    category: "Famille 5",
    // couverture: "Complète",
    plafond: "200$",
    franchise: "0$",
    delaiCarence: "12 mois",
    // remboursement: "100%",
    // specialistes: ["Oncologue", "Chirurgien", "Radiothérapeute"],
    icon: "Activity",
    description: "Tous types de cancers, chimiothérapie, radiothérapie"
  },
  {
    id: "kimia+",
    name: "Kimia+",
    category: "Famille 7",
    // couverture: "Partielle",
    plafond: "75,000$",
    franchise: "300$",
    delaiCarence: "9 mois",
    // remboursement: "80%",
    // specialistes: ["Neurologue", "Neurochirurgien"],
    icon: "Brain",
    description: "Sclérose en plaques, épilepsie, Parkinson, Alzheimer"
  },
];

export default function SouscriptionDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (data: any) => {
    setIsLoading(true)
    try {
      await api.post('auth/register/', data);
      toast.success("Utilisateur créé avec succès!");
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
        <Link to="/claims">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Remplissez le formulaire</h1>
          <p className="text-muted-foreground">Créer un nouvel agent</p>
        </div>
      </div>

      <AgentForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  )
}
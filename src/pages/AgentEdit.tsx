import { useState, useEffect } from "react"
import { useNavigate, useParams, Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import api from "@/lib/axios"
import { AgentForm } from "@/components/forms/agent-form"

export default function LeadEdit() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [isLoading, setIsLoading] = useState(false)
  const [prospect, setProspect] = useState([]);
  console.log(prospect);

  useEffect(()=>{
    const getProspect = async () => {
      await api.get('agents/agents/'+id)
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
    
    toast.success("Agent mis à jour avec succès!")
    navigate(`/agents/${id}`)
    setIsLoading(false)
  }

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="flex items-center gap-4 mb-6">
        <Link to={`/agent/${id}`}>
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Modifier l'agent</h1>
          {/* <p className="text-muted-foreground">Lead {prospect.id}</p> */}
        </div>
      </div>

      <AgentForm 
        initialData={prospect}
        onSubmit={handleSubmit} 
        isLoading={isLoading} 
      />
    </div>
  )
}
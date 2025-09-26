import { useState, useEffect } from "react"
import { useNavigate, useParams, Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProspectForm } from "@/components/forms/lead-form"
import { toast } from "sonner"
import api from "@/lib/axios"

export default function LeadEdit() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [isLoading, setIsLoading] = useState(false)
  const [prospect, setProspect] = useState(null);

  useEffect(()=>{
    const getProspect = async () => {
      await api.get('prospects/prospects/'+id)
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
    try {
      await api.put('prospects/prospects/'+id+'/', data);    
      toast.success("Prospect mis à jour avec succès!")
      navigate(`/leads/${id}`)
    } catch (error) {
      toast.success("Une erreur est survenu!");
      console.log({error});
    } finally {
      setIsLoading(false)
    }
  }

  if (!prospect) return <div>Chargement...</div>;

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

      <ProspectForm 
        initialData={prospect}
        onSubmit={handleSubmit} 
        isLoading={isLoading} 
      />
    </div>
  )
}
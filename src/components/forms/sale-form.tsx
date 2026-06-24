import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import api from "@/lib/axios";
import { toast } from "sonner"

export function SaleForm() {
  const user = JSON.parse(localStorage.getItem('user'))?.id;
  const navigate = useNavigate();

  const [agent, setAgent] = useState(null);
  useEffect(()=>{
    const getAgent = async () => {
      try {
        await api.get(`agents/${user}`)
        .then((res)=>{
          setAgent(res?.data)
        })
        .catch((err)=>{
          console.log(err)
        })
      } catch (error) {
        console.log(error)
      }
    }
    getAgent();
  }, [user]);

  // const [sub, setSub] = useState(null);    
  // useEffect(()=>{
  //   const getSub = async () => {
  //     await api.get(`subscriptions/subscriptions/${user}`) 
  //     .then((res)=>{
  //       setSub(res?.data)
  //     })
  //     .catch((err)=>{
  //       console.log(err)
  //     })
  //   }
  //   getSub();
  // }, [user]); 

  const [isLoading, setIsLoading] = useState(false)
  const reference = 'PM-'+Math.random().toString().slice(2,9);
  const [formData, setFormData] = useState({
    reference: reference,
    client: "",
    subscription: "",
    amount: 0,
    agent: user,
    created_by: user,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true)
    try {
      const resp = await api.post('payments/payments/', {
        reference: formData.reference, 
        created_by: formData.created_by, 
        client: formData.client, 
        subscription: formData.subscription, 
        amount: formData.amount,
        agent : formData.agent, 
      }); 

      if(resp.status === 201) {
        const res = await api.post('payments/payment-history/', {
          agent : formData.agent, 
          action: 'PAYMENT', 
          amount: formData.amount,
          old_solde: parseFloat(agent.solde),
          new_solde: parseFloat(agent.solde) - formData.amount,
          reference: resp.data.id,
        });

        const res2 = await api.patch(`agents/agents/${agent.id}/`, {
          solde: parseFloat(agent.solde) - formData.amount,
        });
        agent.solde = parseFloat(agent.solde) - formData.amount;
      }
      
      toast.success("Paiement éffectué avec succès!");
      navigate("/sales")
    } catch (error) {
      toast.error( "Une erreur est survenu!");
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <Button
        variant="ghost"
        onClick={() => navigate("/sales")}
        className="mb-6"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Retour aux ventes
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>
            Ajouter une vente
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="client">ID Client *</Label>
                <Input
                  id="client"
                  value={formData.client}
                  onChange={(e) =>
                    setFormData({ ...formData, client: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Montant *</Label>
                <Input
                  id="amount"
                  type="number"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: Number(e.target.value) })
                  }
                  required
                />
              </div>
            </div>

            <div className="flex gap-4 justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/sales")}
              >
                Annuler
              </Button>
              
              {
                isLoading
                ? <Button disabled={true}>
                  Enregistrement en cours...
                </Button>
                : <Button type="submit">
                  Enregistrer
                </Button>
              }
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
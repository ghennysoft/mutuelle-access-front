import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Wallet, AlertTriangle } from "lucide-react";
import api from "@/lib/axios";
import { toast } from "sonner";

export function SaleForm() {
  const navigate = useNavigate();
  const userId = JSON.parse(localStorage.getItem('user'))?.id;

  const [agent, setAgent] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ client: "", subscription: "", amount: 0, method: "cash", reference: "" });

  useEffect(() => {
    if (!userId) return;
    api.get(`agents/${userId}/`).then(r => setAgent(r.data)).catch(() => {});
  }, [userId]);

  const solde = Number(agent?.solde ?? 0);
  const canPay = formData.amount > 0 && formData.amount <= solde;
  const ref = 'PM-'+'-'+Math.random().toString().slice(2,9);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canPay) {
      toast.error("Solde insuffisant ou montant invalide.");
      return;
    }
    setIsLoading(true);
    try {
      await api.post('payments/payments/', {
        client: formData.client,
        subscription: formData.subscription || null,
        amount: formData.amount,
        method: formData.method,
        reference: ref,
      });
      toast.success("Paiement enregistré.");
      navigate("/sales");
    } catch (err) {
      const msg = err?.response?.data?.solde || err?.response?.data?.client || "Erreur lors du paiement.";
      toast.error(typeof msg === "string" ? msg : "Erreur lors du paiement.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <Button variant="ghost" onClick={() => navigate("/sales")} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" /> Retour aux ventes
      </Button>

      {/* Bandeau solde */}
      <div className="mb-4 flex items-center gap-3 rounded-xl bg-gradient-primary text-primary-foreground p-4">
        <Wallet className="w-5 h-5" />
        <span className="font-medium">Solde disponible :</span>
        <span className="font-bold">{solde.toLocaleString('fr-FR')} CDF</span>
      </div>

      <Card>
        <CardHeader><CardTitle>Enregistrer un paiement client</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="client">ID Client *</Label>
                <Input id="client" value={formData.client}
                  onChange={(e) => setFormData({ ...formData, client: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subscription">ID Abonnement (optionnel)</Label>
                <Input id="subscription" value={formData.subscription}
                  onChange={(e) => setFormData({ ...formData, subscription: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Montant (CDF) *</Label>
                <Input id="amount" type="number" min={1} value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="method">Méthode</Label>
                <select id="method" className="w-full border rounded-md p-2"
                  value={formData.method}
                  onChange={(e) => setFormData({ ...formData, method: e.target.value })}>
                  <option value="cash">Espèces</option>
                  <option value="mobile_money">Mobile Money</option>
                  <option value="bank_transfer">Virement</option>
                  <option value="bank_card">Carte bancaire</option>
                </select>
              </div>
            </div>

            {formData.amount > solde && (
              <div className="flex items-center gap-2 text-sm text-destructive">
                <AlertTriangle className="w-4 h-4" />
                Le montant dépasse votre solde.
              </div>
            )}

            <div className="flex gap-4 justify-end">
              <Button type="button" variant="outline" onClick={() => navigate("/sales")}>Annuler</Button>
              <Button type="submit" disabled={isLoading || !canPay}>
                {isLoading ? "Enregistrement..." : "Enregistrer"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
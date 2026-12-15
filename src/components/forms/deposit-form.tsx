import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import api from "@/lib/axios";
import { toast } from "sonner";
import { getRole, defaultDepositSource } from "@/lib/permissions";

export function DepositForm() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const role = getRole();

  const [beneficiaries, setBeneficiaries] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    beneficiary: "",
    amount: 0,
    source: defaultDepositSource(role),
    method: "cash",
    note: "",
  });

  // Charge les bénéficiaires possibles selon le rôle
  useEffect(() => {
    const load = async () => {
      setLoadingList(true);
      try {
        if (role === 'admin' || role === 'staff') {
          const r = await api.get('agents/agents/?role=manager');
          setBeneficiaries(r.data?.results ?? r.data ?? []);
          setLoadingList(false);
        } else if (role === 'manager') {
          const r = await api.get('agents/agents/?role=agent');
          const list = r.data?.results ?? r.data ?? [];
          const removeCurrent = list?.filter(agent => agent?.user !== user?.id);
          setBeneficiaries(removeCurrent);
          setLoadingList(false);
        } 
        // else if (role === 'agent') {
        //   const r = await api.get(`agents/agents/${user.id}/`);
        //   setBeneficiaries([r.data]);   // soi-même uniquement
        //   setLoadingList(false);
        // }
      } catch { /* ignore */ }
    };
    load();
  }, [role, user.id]);

  // useEffect(() => {
  //   (async () => {
  //     setLoadingList(true);
  //     try {
  //       const r = await api.get('payments/deposits/beneficiaries/');
  //       setBeneficiaries(Array.isArray(r.data) ? r.data : (r.data?.results ?? []));
  //     } catch {
  //       toast.error("Impossible de charger les bénéficiaires.");
  //     } finally {
  //       setLoadingList(false);
  //     }
  //   })();
  // }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.beneficiary || formData.amount <= 0) {
      toast.error("Veuillez renseigner un bénéficiaire et un montant valide.");
      return;
    }
    setLoading(true);
    try {
      await api.post('payments/deposits/', formData);
      toast.success("Dépôt enregistré.");
      navigate("/deposits");
    } catch (err) {
      const d = err?.response?.data;
      const msg = typeof d === 'object' ? Object.values(d).flat().join(' ') : "Erreur.";
      toast.error(msg || "Erreur lors du dépôt.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-3xl">
      <Button variant="ghost" onClick={() => navigate("/deposits")} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" /> Retour aux dépôts
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Nouveau dépôt</CardTitle>
          <CardDescription>
            {role === 'admin' && "Créditez le solde d'un manager."}
            {role === 'manager' && "Créditez un agent."}
            {role === 'agent' && "Déclarez un dépôt en espèces remis à votre manager."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label>Bénéficiaire *</Label>
              <select required className="w-full border rounded-md p-2 bg-background"
                value={formData.beneficiary}
                onChange={(e) => setFormData({ ...formData, beneficiary: e.target.value })}
                disabled={loadingList}>
                <option value="">{loadingList ? "Chargement…" : "— Sélectionner —"}</option>
                {beneficiaries.map(b => (
                  <option key={b.id} value={b.id}>
                    {b.first_name} {b.last_name} — solde {Number(b.solde ?? 0).toLocaleString('fr-FR')} CDF
                  </option>
                ))}
              </select>
              {!loadingList && beneficiaries.length === 0 && (
                <p className="text-xs text-destructive">Aucun bénéficiaire disponible.</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Montant (CDF) *</Label>
                <Input type="number" min={1} value={formData.amount} required
                  onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })} />
              </div>
              <div className="space-y-2">
                <Label>Méthode</Label>
                <select className="w-full border rounded-md p-2"
                  value={formData.method}
                  onChange={(e) => setFormData({ ...formData, method: e.target.value })}>
                  <option value="cash">Espèces</option>
                  <option value="mobile_money">Mobile Money</option>
                  <option value="bank_transfer">Virement</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Note (optionnel)</Label>
              <Input value={formData.note}
                onChange={(e) => setFormData({ ...formData, note: e.target.value })} />
            </div>

            <div className="flex justify-end gap-4">
              <Button type="button" variant="outline" onClick={() => navigate("/deposits")}>Annuler</Button>
              <Button type="submit" disabled={loading}>{loading ? "Enregistrement..." : "Enregistrer"}</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
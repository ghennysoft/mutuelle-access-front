import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Users } from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter,
} from "@/components/ui/dialog";
import api from "@/lib/axios";
import { toast } from "sonner";

const REL_LABEL = {
  spouse: "Conjoint(e)", child: "Enfant", parent: "Parent",
  sibling: "Frère/Sœur", other: "Autre",
};

const EMPTY = {
  first_name: "", last_name: "", relationship: "child",
  date_of_birth: "", gender: "M", phone_number: "",
};

export function ClientBeneficiariesSection({ subscriptionId }) {
  const [list, setList] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);

  const load = () => {
    api.get(`subscriptions/subscriptions/${subscriptionId}/beneficiaries/`)
      .then(r => setList(Array.isArray(r.data) ? r.data : []))
      .catch(() => setList([]));
  };

  useEffect(() => { if (subscriptionId) load(); }, [subscriptionId]);

  const handleAdd = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post(
        `subscriptions/subscriptions/${subscriptionId}/beneficiaries/`,
        form
      );
      toast.success("Bénéficiaire ajouté.");
      setForm(EMPTY);
      setOpen(false);
      load();
    } catch (err) {
      const d = err?.response?.data;
      toast.error(typeof d === 'object' ? Object.values(d).flat().join(' ') : "Erreur.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Supprimer ce bénéficiaire ?")) return;
    try {
      await api.delete(`subscriptions/beneficiaries/${id}/`);
      toast.success("Bénéficiaire retiré.");
      load();
    } catch {
      toast.error("Erreur lors de la suppression.");
    }
  };

  return (
    <Card className="bg-gradient-secondary border-0 shadow-green">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" /> Bénéficiaires
          </CardTitle>
          <CardDescription>
            {list.length} personne(s) couverte(s) par cette souscription
          </CardDescription>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary">
              <Plus className="w-4 h-4 mr-2" /> Ajouter
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Nouveau bénéficiaire</DialogTitle></DialogHeader>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Prénom *</Label>
                  <Input required value={form.first_name}
                    onChange={e => setForm({ ...form, first_name: e.target.value })} />
                </div>
                <div>
                  <Label>Nom *</Label>
                  <Input required value={form.last_name}
                    onChange={e => setForm({ ...form, last_name: e.target.value })} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Lien *</Label>
                  <select className="w-full border rounded-md p-2 bg-background"
                    value={form.relationship}
                    onChange={e => setForm({ ...form, relationship: e.target.value })}>
                    {Object.entries(REL_LABEL).map(([k, v]) => (
                      <option key={k} value={k}>{v}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label>Genre</Label>
                  <select className="w-full border rounded-md p-2 bg-background"
                    value={form.gender}
                    onChange={e => setForm({ ...form, gender: e.target.value })}>
                    <option value="M">Homme</option>
                    <option value="F">Femme</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Date de naissance</Label>
                  <Input type="date" value={form.date_of_birth}
                    onChange={e => setForm({ ...form, date_of_birth: e.target.value })} />
                </div>
                <div>
                  <Label>Téléphone</Label>
                  <Input value={form.phone_number}
                    onChange={e => setForm({ ...form, phone_number: e.target.value })} />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  Annuler
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? "Ajout..." : "Ajouter"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {list.length === 0 ? (
          <p className="text-muted-foreground text-sm">Aucun bénéficiaire enregistré.</p>
        ) : (
          <div className="space-y-2">
            {list.map(b => (
              <div key={b.id} className="flex items-center justify-between p-3 rounded-lg bg-background/40">
                <div>
                  <p className="font-medium">{b.first_name} {b.last_name}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Badge variant="outline">{REL_LABEL[b.relationship] ?? b.relationship}</Badge>
                    {b.date_of_birth && <span>Né(e) le {b.date_of_birth}</span>}
                    {b.phone_number && <span>· {b.phone_number}</span>}
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(b.id)}>
                  <Trash2 className="w-4 h-4 text-destructive" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
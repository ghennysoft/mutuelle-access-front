import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SaleFormProps {
  initialData?: {
    id?: string;
    client: string;
    produit: string;
    montant: number;
    commission: number;
    statut: string;
    dateVente: string;
    dateCloture?: string;
  };
  mode: "add" | "edit";
}

export function SaleForm({ initialData, mode }: SaleFormProps) {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    client: initialData?.client || "",
    produit: initialData?.produit || "",
    montant: initialData?.montant || 0,
    commission: initialData?.commission || 0,
    statut: initialData?.statut || "En cours",
    dateVente: initialData?.dateVente || new Date().toISOString().split("T")[0],
    dateCloture: initialData?.dateCloture || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Ici, vous ajouterez l'appel API pour sauvegarder
    console.log("Sale data:", formData);
    
    toast({
      title: mode === "add" ? "Vente ajoutée" : "Vente modifiée",
      description: mode === "add" 
        ? "La vente a été ajoutée avec succès."
        : "La vente a été modifiée avec succès.",
    });
    
    navigate("/sales");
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
            {mode === "add" ? "Ajouter une vente" : "Modifier la vente"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="client">Client *</Label>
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
                <Label htmlFor="produit">Produit *</Label>
                <Select
                  value={formData.produit}
                  onValueChange={(value) =>
                    setFormData({ ...formData, produit: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un produit" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="eco">Batela Eco <b>6,5$</b></SelectItem>
                    <SelectItem value="premium">Batela Premium <b>7,5$</b></SelectItem>
                    <SelectItem value="vip">Batela VIP <b>9$</b></SelectItem>
                    <SelectItem value="mibatela">Batela Mibatela <b>5$</b></SelectItem>
                    <SelectItem value="academia">Batela Academia <b>4$</b></SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.statut === "Finalisée" && (
                <div className="space-y-2">
                  <Label htmlFor="dateCloture">Date de clôture</Label>
                  <Input
                    id="dateCloture"
                    type="date"
                    value={formData.dateCloture}
                    onChange={(e) =>
                      setFormData({ ...formData, dateCloture: e.target.value })
                    }
                  />
                </div>
              )}
            </div>

            <div className="flex gap-4 justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/sales")}
              >
                Annuler
              </Button>
              <Button type="submit">
                {mode === "add" ? "Ajouter" : "Enregistrer"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
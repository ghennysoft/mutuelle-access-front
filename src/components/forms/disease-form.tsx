import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { X, Heart, Brain, Eye, Bone, Activity, Stethoscope } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface DiseaseFormData {
  nom: string;
  categorie: string;
  couverture: string;
  plafond: string;
  franchise: string;
  delaiCarence: string;
  remboursement: string;
  specialistes: string[];
  icon: string;
  description: string;
}

interface DiseaseFormProps {
  initialData?: Partial<DiseaseFormData>;
  onSubmit: (data: DiseaseFormData) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

const iconOptions = [
  { value: "Heart", label: "Cœur", icon: Heart },
  { value: "Brain", label: "Cerveau", icon: Brain },
  { value: "Eye", label: "Œil", icon: Eye },
  { value: "Bone", label: "Os", icon: Bone },
  { value: "Activity", label: "Activité", icon: Activity },
  { value: "Stethoscope", label: "Stéthoscope", icon: Stethoscope }
];

export default function DiseaseForm({ initialData, onSubmit, onCancel, isEditing = false }: DiseaseFormProps) {
  const { toast } = useToast();
  const [specialistes, setSpecialistes] = useState<string[]>(initialData?.specialistes || []);
  const [newSpecialiste, setNewSpecialiste] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<DiseaseFormData>({
    defaultValues: {
      nom: initialData?.nom || "",
      categorie: initialData?.categorie || "",
      couverture: initialData?.couverture || "",
      plafond: initialData?.plafond || "",
      franchise: initialData?.franchise || "",
      delaiCarence: initialData?.delaiCarence || "",
      remboursement: initialData?.remboursement || "",
      icon: initialData?.icon || "Activity",
      description: initialData?.description || "",
      specialistes: initialData?.specialistes || []
    }
  });

  const selectedIcon = watch("icon");

  const addSpecialiste = () => {
    if (newSpecialiste.trim() && !specialistes.includes(newSpecialiste.trim())) {
      const updatedSpecialistes = [...specialistes, newSpecialiste.trim()];
      setSpecialistes(updatedSpecialistes);
      setValue("specialistes", updatedSpecialistes);
      setNewSpecialiste("");
    }
  };

  const removeSpecialiste = (index: number) => {
    const updatedSpecialistes = specialistes.filter((_, i) => i !== index);
    setSpecialistes(updatedSpecialistes);
    setValue("specialistes", updatedSpecialistes);
  };

  const handleFormSubmit = async (data: DiseaseFormData) => {
    try {
      await onSubmit({
        ...data,
        specialistes
      });
      
      toast({
        title: isEditing ? "Couverture modifiée" : "Couverture ajoutée",
        description: isEditing 
          ? "La couverture maladie a été mise à jour avec succès."
          : "La nouvelle couverture maladie a été ajoutée avec succès.",
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de l'enregistrement.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle className="text-foreground">
            {isEditing ? "Modifier la couverture maladie" : "Ajouter une couverture maladie"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="nom">Nom de la maladie/pathologie</Label>
                <Input
                  id="nom"
                  placeholder="ex: Maladies cardiovasculaires"
                  {...register("nom", { required: "Le nom est requis" })}
                />
                {errors.nom && (
                  <p className="text-sm text-red-600">{errors.nom.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="categorie">Catégorie médicale</Label>
                <Select onValueChange={(value) => setValue("categorie", value)} defaultValue={initialData?.categorie}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner la catégorie" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Cardiologie">Cardiologie</SelectItem>
                    <SelectItem value="Oncologie">Oncologie</SelectItem>
                    <SelectItem value="Neurologie">Neurologie</SelectItem>
                    <SelectItem value="Ophtalmologie">Ophtalmologie</SelectItem>
                    <SelectItem value="Orthopédie">Orthopédie</SelectItem>
                    <SelectItem value="Pneumologie">Pneumologie</SelectItem>
                    <SelectItem value="Gastroentérologie">Gastroentérologie</SelectItem>
                    <SelectItem value="Dermatologie">Dermatologie</SelectItem>
                    <SelectItem value="Endocrinologie">Endocrinologie</SelectItem>
                  </SelectContent>
                </Select>
                {errors.categorie && (
                  <p className="text-sm text-red-600">{errors.categorie.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="couverture">Type de couverture</Label>
                <Select onValueChange={(value) => setValue("couverture", value)} defaultValue={initialData?.couverture}>
                  <SelectTrigger>
                    <SelectValue placeholder="Niveau de couverture" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Complète">Complète</SelectItem>
                    <SelectItem value="Partielle">Partielle</SelectItem>
                    <SelectItem value="Limitée">Limitée</SelectItem>
                  </SelectContent>
                </Select>
                {errors.couverture && (
                  <p className="text-sm text-red-600">{errors.couverture.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="icon">Icône</Label>
                <Select onValueChange={(value) => setValue("icon", value)} defaultValue={initialData?.icon || "Activity"}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choisir une icône" />
                  </SelectTrigger>
                  <SelectContent>
                    {iconOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        <div className="flex items-center space-x-2">
                          <option.icon className="w-4 h-4" />
                          <span>{option.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="plafond">Plafond de remboursement</Label>
                <Input
                  id="plafond"
                  placeholder="ex: 100,000€"
                  {...register("plafond", { required: "Le plafond est requis" })}
                />
                {errors.plafond && (
                  <p className="text-sm text-red-600">{errors.plafond.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="franchise">Franchise</Label>
                <Input
                  id="franchise"
                  placeholder="ex: 200€"
                  {...register("franchise", { required: "La franchise est requise" })}
                />
                {errors.franchise && (
                  <p className="text-sm text-red-600">{errors.franchise.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="delaiCarence">Délai de carence</Label>
                <Input
                  id="delaiCarence"
                  placeholder="ex: 6 mois"
                  {...register("delaiCarence", { required: "Le délai de carence est requis" })}
                />
                {errors.delaiCarence && (
                  <p className="text-sm text-red-600">{errors.delaiCarence.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="remboursement">Taux de remboursement</Label>
                <Input
                  id="remboursement"
                  placeholder="ex: 100%"
                  {...register("remboursement", { required: "Le taux de remboursement est requis" })}
                />
                {errors.remboursement && (
                  <p className="text-sm text-red-600">{errors.remboursement.message}</p>
                )}
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="description">Description des pathologies couvertes</Label>
                <Textarea
                  id="description"
                  placeholder="Détaillez les types de pathologies, traitements et interventions couvertes..."
                  {...register("description", { required: "La description est requise" })}
                />
                {errors.description && (
                  <p className="text-sm text-red-600">{errors.description.message}</p>
                )}
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label>Spécialistes médicaux</Label>
                <div className="flex space-x-2">
                  <Input
                    placeholder="Ajouter un spécialiste"
                    value={newSpecialiste}
                    onChange={(e) => setNewSpecialiste(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSpecialiste())}
                  />
                  <Button type="button" onClick={addSpecialiste} variant="outline">
                    Ajouter
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {specialistes.map((spec, index) => (
                    <Badge key={index} variant="outline" className="flex items-center space-x-1">
                      <span>{spec}</span>
                      <button
                        type="button"
                        onClick={() => removeSpecialiste(index)}
                        className="ml-1 hover:text-red-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex space-x-4 pt-6">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-gradient-primary shadow-green hover:shadow-glow"
              >
                {isSubmitting ? "Enregistrement..." : (isEditing ? "Modifier" : "Ajouter")}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
              >
                Annuler
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
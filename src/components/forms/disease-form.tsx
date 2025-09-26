import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Heart, Brain, Eye, Bone, Activity, Stethoscope } from "lucide-react";
import { toast } from "sonner";


interface DiseaseFormData {
  name: string;
  icon: string;
  coverage_type: string;
  coverage_limit: number;
  category: string;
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
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm<DiseaseFormData>({
    defaultValues: {
      name: initialData?.name || "",
      icon: initialData?.icon || "",
      category: initialData?.category || "",
      description: initialData?.description || "",
      coverage_type: initialData?.coverage_type || "",
      coverage_limit: initialData?.coverage_limit || null,
    }
  });

  const handleFormSubmit = async (data: DiseaseFormData) => {
    try {
      await onSubmit(data);
      
      isEditing 
      ? toast("La couverture maladie a été mise à jour avec succès.")
      : toast("La nouvelle couverture maladie a été ajoutée avec succès.")
    } catch (error) {
      toast("Une erreur est survenue lors de l'enregistrement.");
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
                <Label htmlFor="name">Nom de la maladie/pathologie</Label>
                <Input
                  id="name"
                  placeholder="ex: Maladies cardiovasculaires"
                  {...register("name", { required: "Le nom est requis" })}
                />
                {errors.name && (
                  <p className="text-sm text-red-600">{errors.name.message}</p>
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
                <Label htmlFor="coverage_type">Type de couverture</Label>
                <Select onValueChange={(value) => setValue("coverage_type", value)} defaultValue={initialData?.coverage_type}>
                  <SelectTrigger>
                    <SelectValue placeholder="Niveau de couverture" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Complète">Complète</SelectItem>
                    <SelectItem value="Partielle">Partielle</SelectItem>
                    <SelectItem value="Limitée">Limitée</SelectItem>
                  </SelectContent>
                </Select>
                {errors.coverage_type && (
                  <p className="text-sm text-red-600">{errors.coverage_type.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="coverage_limit">Plafond ($)</Label>
                <Input
                  id="coverage_limit"
                  placeholder="ex: 300"
                  {...register("coverage_limit", { required: "Le coverage_limit est requis" })}
                />
                {errors.coverage_limit && (
                  <p className="text-sm text-red-600">{errors.coverage_limit.message}</p>
                )}
              </div>
              
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="category">Catégorie médicale</Label>
                <Select onValueChange={(value) => setValue("category", value)} defaultValue={initialData?.category}>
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
                {errors.category && (
                  <p className="text-sm text-red-600">{errors.category.message}</p>
                )}
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="description">Description des pathologies couvertes</Label>
                <Textarea
                  id="description"
                  placeholder="ex: Infarctus, AVC, insuffisance cardiaque, arythmies"
                  {...register("description", { required: "La description est requise" })}
                />
                {errors.description && (
                  <p className="text-sm text-red-600">{errors.description.message}</p>
                )}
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
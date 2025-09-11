import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import { toast } from "sonner";

interface HospitalFormData {
  name: string;
  type: string;
  address: string;
  speciality: string;
  phone: string;
  email: string;
  contract_start_date: string;
  contract_end_date: string;
}

interface HospitalFormProps {
  initialData?: Partial<HospitalFormData>;
  onSubmit: (data: HospitalFormData) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

export default function HospitalForm({ initialData, onSubmit, onCancel, isEditing = false }: HospitalFormProps) {
  
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<HospitalFormData>({
    defaultValues: {
      name: initialData?.name || "",
      type: initialData?.type || "",
      address: initialData?.address || "",
      speciality: initialData?.speciality || "",
      phone: initialData?.phone || "",
      email: initialData?.email || "",
      contract_start_date: initialData?.contract_start_date || "",
      contract_end_date: initialData?.contract_end_date || "",
    }
  });

  const handleFormSubmit = async (data: HospitalFormData) => {
    try {
      await onSubmit(data);
      isEditing ? toast.success("Hôpital modifié avec succès!") : toast.success("Hôpital créé avec succès!")
    } catch (error) {
      toast.error("Une erreur est survenue lors de l'enregistrement.");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle className="text-foreground">
            {isEditing ? "Modifier l'hôpital partenaire" : "Ajouter un hôpital partenaire"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nom de l'établissement</Label>
                <Input
                  id="name"
                  value={initialData?.name}
                  placeholder="Nom de l'hôpital"
                  {...register("name", { required: "Le nom est requis" })}
                />
                {errors.name && (
                  <p className="text-sm text-red-600">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Type d'établissement</Label>
                <Select onValueChange={(value) => setValue("type", value)} defaultValue={initialData?.type}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner le type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="private">Privée</SelectItem>
                    <SelectItem value="public">Public</SelectItem>
                  </SelectContent>
                </Select>
                {errors.type && (
                  <p className="text-sm text-red-600">{errors.type.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="speciality">Spécialité(s)</Label>
                <Input
                  id="speciality"
                  value={initialData?.speciality}
                  placeholder="Ex: Ophtamologie, Diabète, Aémie"
                  {...register("speciality", { required: "L'adresse est requis" })}
                />
                {errors.speciality && (
                  <p className="text-sm text-red-600">{errors.speciality.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Adresse</Label>
                <Input
                  id="address"
                  value={initialData?.address}
                  placeholder="Adresse complète de l'établissement"
                  {...register("address", { required: "L'adresse est requis" })}
                />
                {errors.address && (
                  <p className="text-sm text-red-600">{errors.address.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Numéro de téléphone</Label>
                <Input
                  id="phone"
                  value={initialData?.phone}
                  placeholder="+243 000 000 000"
                  {...register("phone", { required: "Le téléphone est requis" })}
                />
                {errors.phone && (
                  <p className="text-sm text-red-600">{errors.phone.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Adresse email</Label>
                <Input
                  id="email"
                  type="email"
                  value={initialData?.email}
                  placeholder="contact@hopital.fr"
                  {...register("email", { 
                    required: "L'email est requis",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Format d'email invalide"
                    }
                  })}
                />
                {errors.email && (
                  <p className="text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="contract_start_date">Date de début de contrat</Label>
                <Input
                  id="contract_start_date"
                  type="date"
                  value={initialData?.contract_start_date}
                  {...register("contract_start_date", { required: "La date est requise" })}
                />
                {errors.contract_start_date && (
                  <p className="text-sm text-red-600">{errors.contract_start_date.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="contract_end_date">Date de fin de contrat</Label>
                <Input
                  id="contract_end_date"
                  type="date"
                  value={initialData?.contract_end_date}
                  {...register("contract_end_date", { required: "La date est requise" })}
                />
                {errors.contract_end_date && (
                  <p className="text-sm text-red-600">{errors.contract_end_date.message}</p>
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
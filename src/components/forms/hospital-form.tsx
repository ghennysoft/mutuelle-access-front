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
import { useToast } from "@/hooks/use-toast";

interface HospitalFormData {
  nom: string;
  type: string;
  adresse: string;
  telephone: string;
  email: string;
  conventionnement: string;
  litsDisponibles: number;
  urgences24h: boolean;
  specialites: string[];
}

interface HospitalFormProps {
  initialData?: Partial<HospitalFormData>;
  onSubmit: (data: HospitalFormData) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

export default function HospitalForm({ initialData, onSubmit, onCancel, isEditing = false }: HospitalFormProps) {
  const { toast } = useToast();
  const [specialites, setSpecialites] = useState<string[]>(initialData?.specialites || []);
  const [newSpecialite, setNewSpecialite] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<HospitalFormData>({
    defaultValues: {
      nom: initialData?.nom || "",
      type: initialData?.type || "",
      adresse: initialData?.adresse || "",
      telephone: initialData?.telephone || "",
      email: initialData?.email || "",
      conventionnement: initialData?.conventionnement || "",
      litsDisponibles: initialData?.litsDisponibles || 0,
      urgences24h: initialData?.urgences24h || false,
      specialites: initialData?.specialites || []
    }
  });

  const urgences24h = watch("urgences24h");

  const addSpecialite = () => {
    if (newSpecialite.trim() && !specialites.includes(newSpecialite.trim())) {
      const updatedSpecialites = [...specialites, newSpecialite.trim()];
      setSpecialites(updatedSpecialites);
      setValue("specialites", updatedSpecialites);
      setNewSpecialite("");
    }
  };

  const removeSpecialite = (index: number) => {
    const updatedSpecialites = specialites.filter((_, i) => i !== index);
    setSpecialites(updatedSpecialites);
    setValue("specialites", updatedSpecialites);
  };

  const handleFormSubmit = async (data: HospitalFormData) => {
    try {
      await onSubmit({
        ...data,
        specialites
      });
      
      toast({
        title: isEditing ? "Hôpital modifié" : "Hôpital ajouté",
        description: isEditing 
          ? "Les informations de l'hôpital ont été mises à jour avec succès."
          : "Le nouvel hôpital partenaire a été ajouté avec succès.",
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
            {isEditing ? "Modifier l'hôpital partenaire" : "Ajouter un hôpital partenaire"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="nom">Nom de l'établissement</Label>
                <Input
                  id="nom"
                  placeholder="Nom de l'hôpital"
                  {...register("nom", { required: "Le nom est requis" })}
                />
                {errors.nom && (
                  <p className="text-sm text-red-600">{errors.nom.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Type d'établissement</Label>
                <Select onValueChange={(value) => setValue("type", value)} defaultValue={initialData?.type}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner le type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CHU">CHU</SelectItem>
                    <SelectItem value="Clinique privée">Clinique privée</SelectItem>
                    <SelectItem value="Hôpital public">Hôpital public</SelectItem>
                    <SelectItem value="Centre de soins">Centre de soins</SelectItem>
                  </SelectContent>
                </Select>
                {errors.type && (
                  <p className="text-sm text-red-600">{errors.type.message}</p>
                )}
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="adresse">Adresse</Label>
                <Textarea
                  id="adresse"
                  placeholder="Adresse complète de l'établissement"
                  {...register("adresse", { required: "L'adresse est requise" })}
                />
                {errors.adresse && (
                  <p className="text-sm text-red-600">{errors.adresse.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="telephone">Téléphone</Label>
                <Input
                  id="telephone"
                  placeholder="01 23 45 67 89"
                  {...register("telephone", { required: "Le téléphone est requis" })}
                />
                {errors.telephone && (
                  <p className="text-sm text-red-600">{errors.telephone.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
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
                <Label htmlFor="conventionnement">Conventionnement</Label>
                <Select onValueChange={(value) => setValue("conventionnement", value)} defaultValue={initialData?.conventionnement}>
                  <SelectTrigger>
                    <SelectValue placeholder="Type de conventionnement" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Complet">Complet</SelectItem>
                    <SelectItem value="Partiel">Partiel</SelectItem>
                    <SelectItem value="Non conventionné">Non conventionné</SelectItem>
                  </SelectContent>
                </Select>
                {errors.conventionnement && (
                  <p className="text-sm text-red-600">{errors.conventionnement.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="litsDisponibles">Nombre de lits disponibles</Label>
                <Input
                  id="litsDisponibles"
                  type="number"
                  placeholder="150"
                  {...register("litsDisponibles", { 
                    required: "Le nombre de lits est requis",
                    min: { value: 0, message: "Le nombre doit être positif" }
                  })}
                />
                {errors.litsDisponibles && (
                  <p className="text-sm text-red-600">{errors.litsDisponibles.message}</p>
                )}
              </div>

              <div className="space-y-2 md:col-span-2">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="urgences24h"
                    checked={urgences24h}
                    onCheckedChange={(checked) => setValue("urgences24h", checked)}
                  />
                  <Label htmlFor="urgences24h">Urgences 24h/24</Label>
                </div>
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label>Spécialités médicales</Label>
                <div className="flex space-x-2">
                  <Input
                    placeholder="Ajouter une spécialité"
                    value={newSpecialite}
                    onChange={(e) => setNewSpecialite(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSpecialite())}
                  />
                  <Button type="button" onClick={addSpecialite} variant="outline">
                    Ajouter
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {specialites.map((spec, index) => (
                    <Badge key={index} variant="outline" className="flex items-center space-x-1">
                      <span>{spec}</span>
                      <button
                        type="button"
                        onClick={() => removeSpecialite(index)}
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
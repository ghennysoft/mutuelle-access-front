import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AppointmentFormData {
  title: string;
  type: string;
  date: string;
  time: string;
  location: string;
  commercial: string;
  client: string;
  description: string;
  status: string;
}

interface AppointmentFormProps {
  initialData?: Partial<AppointmentFormData>;
  onSubmit: (data: AppointmentFormData) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

export default function AppointmentForm({ initialData, onSubmit, onCancel, isEditing = false }: AppointmentFormProps) {
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm<AppointmentFormData>({
    defaultValues: {
      title: initialData?.title || "",
      type: initialData?.type || "",
      date: initialData?.date || "",
      time: initialData?.time || "",
      location: initialData?.location || "",
      commercial: initialData?.commercial || "",
      client: initialData?.client || "",
      description: initialData?.description || "",
      status: initialData?.status || "programmé"
    }
  });

  const handleFormSubmit = async (data: AppointmentFormData) => {
    try {
      await onSubmit(data);
      
      toast({
        title: isEditing ? "Rendez-vous modifié" : "Rendez-vous créé",
        description: isEditing 
          ? "Le rendez-vous a été mis à jour avec succès."
          : "Le nouveau rendez-vous a été créé avec succès.",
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
          <CardTitle className="flex items-center space-x-2 text-foreground">
            <Calendar className="w-5 h-5 text-primary" />
            <span>
              {isEditing ? "Modifier le rendez-vous" : "Nouveau rendez-vous"}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="title">Titre du rendez-vous</Label>
                <Input
                  id="title"
                  placeholder="ex: Rendez-vous client - Présentation produit"
                  {...register("title", { required: "Le titre est requis" })}
                />
                {errors.title && (
                  <p className="text-sm text-red-600">{errors.title.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Type de rendez-vous</Label>
                <Select onValueChange={(value) => setValue("type", value)} defaultValue={initialData?.type}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner le type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="client">Rendez-vous client</SelectItem>
                    <SelectItem value="lead">Prospection</SelectItem>
                    <SelectItem value="expertise">Expertise sinistre</SelectItem>
                    <SelectItem value="signature">Signature contrat</SelectItem>
                    <SelectItem value="formation">Formation</SelectItem>
                    <SelectItem value="interne">Réunion interne</SelectItem>
                    <SelectItem value="prospection">Appels prospects</SelectItem>
                  </SelectContent>
                </Select>
                {errors.type && (
                  <p className="text-sm text-red-600">{errors.type.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Statut</Label>
                <Select onValueChange={(value) => setValue("status", value)} defaultValue={initialData?.status || "programmé"}>
                  <SelectTrigger>
                    <SelectValue placeholder="Statut du rendez-vous" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="programmé">Programmé</SelectItem>
                    <SelectItem value="confirmé">Confirmé</SelectItem>
                    <SelectItem value="en cours">En cours</SelectItem>
                    <SelectItem value="terminé">Terminé</SelectItem>
                    <SelectItem value="reporté">Reporté</SelectItem>
                    <SelectItem value="annulé">Annulé</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  {...register("date", { required: "La date est requise" })}
                />
                {errors.date && (
                  <p className="text-sm text-red-600">{errors.date.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="time">Heure</Label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    id="time"
                    type="time"
                    className="pl-10"
                    {...register("time", { required: "L'heure est requise" })}
                  />
                </div>
                {errors.time && (
                  <p className="text-sm text-red-600">{errors.time.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="commercial">Commercial responsable</Label>
                <Select onValueChange={(value) => setValue("commercial", value)} defaultValue={initialData?.commercial}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner le commercial" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Sophie Commercial">Sophie Commercial</SelectItem>
                    <SelectItem value="Marc Vendeur">Marc Vendeur</SelectItem>
                    <SelectItem value="Julie Martin">Julie Martin</SelectItem>
                    <SelectItem value="Pierre Dupont">Pierre Dupont</SelectItem>
                  </SelectContent>
                </Select>
                {errors.commercial && (
                  <p className="text-sm text-red-600">{errors.commercial.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="client">Client/Prospect</Label>
                <Input
                  id="client"
                  placeholder="Nom du client ou prospect"
                  {...register("client")}
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="location">Lieu</Label>
                <Input
                  id="location"
                  placeholder="Adresse, bureau, visioconférence..."
                  {...register("location", { required: "Le lieu est requis" })}
                />
                {errors.location && (
                  <p className="text-sm text-red-600">{errors.location.message}</p>
                )}
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="description">Description / Notes</Label>
                <Textarea
                  id="description"
                  placeholder="Détails du rendez-vous, objectifs, documents à prévoir..."
                  rows={4}
                  {...register("description")}
                />
              </div>
            </div>

            <div className="flex space-x-4 pt-6">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-gradient-primary shadow-green hover:shadow-glow"
              >
                {isSubmitting ? "Enregistrement..." : (isEditing ? "Modifier" : "Créer")}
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
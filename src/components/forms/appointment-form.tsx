import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, Mail, Phone, Search, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { useCallback, useEffect, useState } from "react";
import { Skeleton } from "../ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import api from "@/lib/axios";

interface AppointmentFormData {
  title: string;
  description: string;
  type: string;
  date: string;
  time: string;
  status: string;
  priority: string;
  client: string;
  prospect: string;
  location: string;
  note: string;
}

interface AppointmentFormProps {
  initialData?: Partial<AppointmentFormData>;
  onSubmit: (data: AppointmentFormData) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

interface User {
  id: number
  first_name: string
  last_name: string
  email: string
  phone: string
  profile_picture?: string
}

export default function AppointmentForm({ initialData, onSubmit, onCancel, isEditing = false }: AppointmentFormProps) {
  const { toast } = useToast();
  const [userToMeet, setUserToMeet] = useState('');
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [results, setResults] = useState<User[]>([])
  console.log({results});
  const [selectedUser, setSelectedUser] = useState<User | null>(null)  
  console.log({selectedUser});

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm<AppointmentFormData>({
    defaultValues: {
      title: initialData?.title || "",
      description: initialData?.description || "",
      type: initialData?.type || "",
      date: initialData?.date || "",
      time: initialData?.time || "",
      status: initialData?.status || "programmé",
      priority: initialData?.priority || "",
      client: initialData?.client || "",
      prospect: initialData?.prospect || "",
      location: initialData?.location || "",
      note: initialData?.note || "",
    }
  });

  // Fonction de recherche avec debounce
    const searchUsers = useCallback(async (term: string) => {
      if (!term.trim()) {
        setResults([])
        return
      }
      setIsLoading(true)
      try {
        const response = await api.get(`prospects/prospects/search/?q=${encodeURIComponent(term)}`)
        setResults(response.data)
      } catch (err) {
        console.error("Search error:", err)
      } finally {
        setIsLoading(false)
      }
    }, [])
  
    // Effet pour le debounce de la recherche
    useEffect(() => {
      const timer = setTimeout(() => {
        searchUsers(searchTerm)
      }, 300) // Délai de 300ms
  
      return () => clearTimeout(timer)
    }, [searchTerm, searchUsers])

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
                    <SelectItem value="call">Appel téléphonique</SelectItem>
                    <SelectItem value="message">Message</SelectItem>
                    <SelectItem value="meeting">Rencontre</SelectItem>
                    <SelectItem value="appointment">Rendez-vous</SelectItem>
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
                    <SelectItem value="scheduled">Planifié</SelectItem>
                    <SelectItem value="completed">Terminé</SelectItem>
                    <SelectItem value="postponed">Reporté</SelectItem>
                    <SelectItem value="cancelled">Annulé</SelectItem>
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
                <Label htmlFor="priority">Priorité</Label>
                <Select onValueChange={(value) => setValue("priority", value)} defaultValue={initialData?.status || "programmé"}>
                  <SelectTrigger>
                    <SelectValue placeholder="Priorité du rendez-vous" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Basse</SelectItem>
                    <SelectItem value="medium">Moyenne</SelectItem>
                    <SelectItem value="high">Haute</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Lieu</Label>
                <Input
                  id="location"
                  placeholder="Medi Kingura"
                  {...register("location")}
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="with">Vous avez rendez-vous avec : </Label>
                <RadioGroup
                  id="with"
                  className="flex items-center space-x-5"
                >
                  {/* <RadioGroupItem value="client" onClick={(e) => {setUserToMeet('client'); setSelectedUser(null)}} /> Client */}
                  <RadioGroupItem value="prospect" onClick={(e) => {setUserToMeet('prospect'); setSelectedUser(null)}} /> Prospect
                </RadioGroup>
              </div>

              {!selectedUser 
              ? <>
                {userToMeet==='prospect' && 
                  <>
                    <div className="relative">
                      <Label htmlFor="client">Tapez le nom du Client puis selectionnez</Label>
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Rechercher par nom, prénom ou les deux..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>

                    {isLoading && (
                      <div className="mt-4 space-y-3">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="flex items-center space-x-4 p-2">
                            <Skeleton className="h-12 w-12 rounded-full" />
                            <div className="space-y-2">
                              <Skeleton className="h-4 w-[200px]" />
                              <Skeleton className="h-4 w-[150px]" />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {results.length > 0 && (
                      <div className="mt-4 space-y-2">
                        <p className="text-sm text-muted-foreground">
                          {results.length} résultat(s) trouvé(s)
                        </p>
                        {results.map((user) => (
                          <Card key={user?.id} className="hover:bg-accent/50 transition-colors cursor-pointer" onClick={() => setSelectedUser(user)}>
                            <CardContent className="p-3 flex items-center">
                              <Avatar className="h-10 w-10 mr-3">
                                <AvatarImage src={user?.profile_picture} />
                                <AvatarFallback>
                                  {user?.first_name?.[0]}{user?.last_name?.[0]}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="font-medium">
                                  {user?.first_name} {user?.last_name}
                                </div>
                                <div className="text-sm text-muted-foreground flex items-center mt-1">
                                  <Mail className="h-3 w-3 mr-1" />
                                  {user?.email}
                                </div>
                                {user?.phone && (
                                  <div className="text-sm text-muted-foreground flex items-center mt-1">
                                    <Phone className="h-3 w-3 mr-1" />
                                    {user?.phone}
                                  </div>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    )}

                    {!isLoading && searchTerm && results.length === 0 && (
                      <div className="mt-4 text-center text-muted-foreground py-6">
                        <User className="h-12 w-12 mx-auto text-muted-foreground/50" />
                        <p className="mt-2">Aucun utilisateur trouvé</p>
                      </div>
                    )}
                  </>
                }
              </> 
              : <Card className="hover:bg-accent/50 transition-colors cursor-pointer">
                  <CardContent className="p-3 flex items-center">
                    <Avatar className="h-10 w-10 mr-3">
                      <AvatarImage src={selectedUser?.profile_picture} />
                      <AvatarFallback>
                        {selectedUser?.first_name?.[0]}{selectedUser?.last_name?.[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="font-medium">
                        {selectedUser?.first_name} {selectedUser?.last_name}
                      </div>
                      <div className="text-sm text-muted-foreground flex items-center mt-1">
                        <Mail className="h-3 w-3 mr-1" />
                        {selectedUser?.email}
                      </div>
                      {selectedUser?.phone && (
                        <div className="text-sm text-muted-foreground flex items-center mt-1">
                          <Phone className="h-3 w-3 mr-1" />
                          {selectedUser?.phone}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              }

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
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import api from "@/lib/axios"
import { toast } from "sonner"

interface ClientFormData {
  unique_id: string;
  first_name: string;
  last_name: string;
  phone: string;
  address: string;
  emergency_contact: string;
  emergency_relation: string;
  emergency_phone: string;
  pack_type: string;
  activation_date: string;
  expiration_date: string;
  agent_id: string;
}

interface ClientFormProps {
  initialData?: ClientFormData;
  isEdit?: boolean;
}

export default function ClientForm({ initialData, isEdit = false }: ClientFormProps) {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<ClientFormData>({
    mode: 'onBlur', // ou 'onChange'
    defaultValues: initialData || {
      unique_id: "",
      first_name: "",
      last_name: "",
      phone: "",
      address: "",
      emergency_contact: "",
      emergency_relation: "",
      emergency_phone: "",
      pack_type: "",
      activation_date: "",
      expiration_date: "",
      agent_id: "",
    }
  });

  // Fonction de formatage de la date
  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toISOString();
  };

  const onSubmit = async (data: ClientFormData) => {
    setIsLoading(true)
    try {
      data.unique_id = 'CL-'+Math.random().toString().slice(2,7)+new Date().getFullYear().toString().slice(2);
      data.activation_date = formatDate(data.activation_date);
      data.expiration_date = formatDate(data.expiration_date);
      console.log({data});
      const resp = await api.post('clients/clients/', data);
      console.log({resp});
      
      toast.success("Client créé avec succès!");
      navigate("/settings")
    } catch (error) {
      toast.error("Une erreur est survenu!");
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">
          {isEdit ? "Modifier le client" : "Nouveau client"}
        </h1>
        <p className="text-muted-foreground">
          {isEdit ? "Modifiez les informations du client" : "Ajoutez un nouveau client à votre portefeuille"}
        </p>
      </div>

      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle>Informations du client</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="first_name"
                  rules={{ required: "Le prénom est requis" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Prénom</FormLabel>
                      <FormControl>
                        <Input placeholder="Prénom" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="last_name"
                  rules={{ required: "Le nom est requis" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nom</FormLabel>
                      <FormControl>
                        <Input placeholder="Nom" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  rules={{ 
                    required: "Le numéro de téléphone est requis",
                  }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Numéro de téléphone</FormLabel>
                      <FormControl>
                        <Input placeholder="+243 000 000 000" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="address"
                  rules={{ required: "L'adresse' est requise" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Adresse</FormLabel>
                      <FormControl>
                        <Input placeholder="Votre adresse" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="emergency_contact"
                  rules={{ required: "Le contact d'urgence est requise" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Contact d'urgence</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="emergency_phone"
                  rules={{ required: "Le numéro de téléphone d'urgence est requise" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Numéro de téléphone d'urgence</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="emergency_relation"
                  rules={{ required: "Le type de rélation d'urgence est requise" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Type de rélation d'urgence</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="agent_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Code agent</FormLabel> 
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="pack_type"
                  rules={{ required: "Le pack d'abonnement est requis" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Pack d'abonnement</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner un type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="A">Basique</SelectItem>
                          <SelectItem value="B">Premium</SelectItem>
                          <SelectItem value="C">VIP</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="activation_date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date d'activation</FormLabel> 
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="expiration_date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date d'expiration</FormLabel> 
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button 
                  type="submit" 
                  disabled={isLoading}
                  className="bg-gradient-primary shadow-green hover:shadow-glow"
                >
                  {isLoading ? "Sauvegarde..." : isEdit ? "Modifier" : "Ajouter"}
                </Button>
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={() => navigate("/clients")}
                  className="border-primary/20 hover:bg-primary/5"
                >
                  Annuler
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

interface PolicyFormData {
  client: string;
  type: string;
  numero: string;
  prime: string;
  coverage: string;
  debut: string;
  fin: string;
  statut: string;
  details?: string;
}

interface PolicyFormProps {
  initialData?: PolicyFormData;
  isEdit?: boolean;
}

export default function PolicyForm({ initialData, isEdit = false }: PolicyFormProps) {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<PolicyFormData>({
    defaultValues: initialData || {
      client: "",
      type: "",
      numero: "",
      prime: "",
      coverage: "",
      debut: "",
      fin: "",
      statut: "En attente",
      details: ""
    }
  });

  const onSubmit = async (data: PolicyFormData) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: isEdit ? "Police modifiée" : "Police ajoutée",
        description: `La police ${data.numero} a été ${isEdit ? "modifiée" : "ajoutée"} avec succès.`,
      });
      
      navigate("/policies");
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de la sauvegarde.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">
          {isEdit ? "Modifier la police" : "Nouvelle police"}
        </h1>
        <p className="text-muted-foreground">
          {isEdit ? "Modifiez les informations de la police" : "Créez une nouvelle police d'assurance"}
        </p>
      </div>

      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle>Informations de la police</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="client"
                  rules={{ required: "Le client est requis" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Client</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner un client" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="martin-dubois">Martin Dubois</SelectItem>
                          <SelectItem value="sophie-leroy">Sophie Leroy</SelectItem>
                          <SelectItem value="jean-moreau">Jean Moreau</SelectItem>
                          <SelectItem value="claire-bernard">Claire Bernard</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="type"
                  rules={{ required: "Le type est requis" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Type de police</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner un type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Auto">Auto</SelectItem>
                          <SelectItem value="Habitation">Habitation</SelectItem>
                          <SelectItem value="Vie">Vie</SelectItem>
                          <SelectItem value="Santé">Santé</SelectItem>
                          <SelectItem value="Professionnelle">Professionnelle</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="numero"
                  rules={{ required: "Le numéro est requis" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Numéro de police</FormLabel>
                      <FormControl>
                        <Input placeholder="AUTO-2024-001" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="prime"
                  rules={{ required: "La prime est requise" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Prime</FormLabel>
                      <FormControl>
                        <Input placeholder="1,250€" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="debut"
                  rules={{ required: "La date de début est requise" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date de début</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="fin"
                  rules={{ required: "La date de fin est requise" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date de fin</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="statut"
                  rules={{ required: "Le statut est requis" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Statut</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner un statut" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="En attente">En attente</SelectItem>
                          <SelectItem value="Active">Active</SelectItem>
                          <SelectItem value="Suspendue">Suspendue</SelectItem>
                          <SelectItem value="Expirée">Expirée</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="coverage"
                rules={{ required: "La couverture est requise" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Couverture</FormLabel>
                    <FormControl>
                      <Input placeholder="Tous risques, Multirisque, etc." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="details"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Détails supplémentaires</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Informations supplémentaires sur la police" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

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
                  onClick={() => navigate("/policies")}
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
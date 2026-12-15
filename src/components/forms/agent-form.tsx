import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import api from "@/lib/axios"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Heart, Brain, Eye, Bone, Activity, Stethoscope } from "lucide-react";

interface AgentFormData {
  agent_id: string;
  email: string;
  user: string;
  first_name: string;
  last_name: string;
  phone_number: string;

  address: string;
  date_of_birth: string;
  gender: string;
  profile_picture: File | string | null;
  identity_card: File | string | null;
  identity_card_type: string;

  emergency_contact: string;
  emergency_relation: string;
  emergency_phone_number: string;
  created_by: string;

  role: string;
  password: string;
  confirmPassword: string;
}

interface AgentFormProps {
  initialData?: AgentFormData;
  isEdit?: boolean;
  role: string;
}

const getIcon = (iconName: string) => {
  const icons = {
    Heart: Heart,
    Brain: Brain,
    Eye: Eye,
    Bone: Bone,
    Activity: Activity,
    Stethoscope: Stethoscope,
  };
  return icons[iconName as keyof typeof icons] || Activity;
};

export function AgentForm({ initialData, isEdit = false, role }: AgentFormProps) {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user'));
  console.log({user});
  
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<AgentFormData>({
    mode: 'onBlur', // ou 'onChange'
    defaultValues: initialData || {
      agent_id: "",
      email: "",
      user: "",
      first_name: "",
      last_name: "",
      phone_number: "",

      address: "",
      date_of_birth: "",
      gender: "",
      profile_picture: null,
      identity_card_type: "",
      identity_card: null,

      emergency_contact: "",
      emergency_relation: "",
      emergency_phone_number: "",
      created_by: "",

      role: role,
      password: "",
      confirmPassword: "",
    }
  });

  // Gérer le changement de fichier
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    form.setValue("profile_picture", file, { shouldValidate: true });
  };

  // Gérer le changement de fichier
  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    form.setValue("identity_card", file, { shouldValidate: true });
  };

  const month = new Date().getUTCMonth().toString().length < 2 ? '0'+(Number(new Date().getUTCMonth().toString())+1) : Number(new Date().getUTCMonth().toString())+1
  const agent_id = 'AG-'+month+new Date().getFullYear().toString().slice(2)+'-'+Math.random().toString().slice(2,7);

  const onSubmit = async (data: AgentFormData) => {
    setIsLoading(true);
    try {
      const formData = new FormData();
      Object.keys(data).forEach(key => {
        if (data[key]) formData.append(key, data[key]);
      });

      const userData = {
        first_name: formData.get('first_name'),
        last_name:  formData.get('last_name'),
        email:      formData.get('email'),
        role:       formData.get('role'),
        password:   formData.get('password'),
        confirmPassword: formData.get('confirmPassword'),
      };

      if (userData.password !== userData.confirmPassword) {
        toast.error("Les mots de passe ne correspondent pas.");
        return;
      }

      const resp = await api.post('auth/register/', userData);

      if (resp.status === 201) {
        formData.append('agent_id', agent_id);
        formData.append('created_by', user?.id);
        formData.append('user', resp.data.user.id);

        // 👇 Si c'est un manager qui crée, on le lie comme manager de l'agent
        if (user?.role === 'manager') {
          try {
            const myAgent = await api.get(`agents/${user?.id}/`);
            console.log({myAgent})
            formData.append('manager', myAgent.data.id);   // Agent.manager = agent(manager)
          } catch {
            toast.error("Impossible de récupérer votre profil manager.");
            return;
          }
        }

        await api.post('agents/agents/', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      }

      toast.success("Agent créé avec succès !");
      navigate(role === 'manager' ? "/managers" : "/agents");
    } catch (error) {
      toast.error("Une erreur est survenue !");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* <CardHeader>
                <CardTitle>Informations de l'agent</CardTitle>
              </CardHeader> */}
              <div className="pt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  name="email"
                  rules={{ required: "L'email est requis" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="Email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone_number"
                  rules={{ required: "Le numéro de téléphone est requis" }} 
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Numéro de téléphone</FormLabel>
                      <FormControl>
                        <Input placeholder="+243 xxx xxx xxx" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="address"
                  rules={{ required: "L'adresse est requise" }}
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
                  name="gender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Genre</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionnez votre genre" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="M">Homme</SelectItem>
                          <SelectItem value="F">Femme</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="date_of_birth"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date de naissance</FormLabel>
                      <FormControl>
                        <Input type="date" placeholder="" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="profile_picture"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Photo de profile</FormLabel>
                      <FormControl>
                        <Input type="file" onChange={handleFileChange} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="identity_card_type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Types de carte</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionnez votre types de carte" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="electeur">Carte d'électeur</SelectItem>
                          <SelectItem value="passport">Passeport</SelectItem>
                          <SelectItem value="permis">Permis de conduire</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="identity_card"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Photo de la carte d'identité</FormLabel>
                      <FormControl>
                        <Input type="file" onChange={handleCardChange}  />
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
                  name="emergency_phone_number"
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
                  name="password"
                  rules={{ required: "Le mot de passe est requis" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mot de passe</FormLabel>
                      <FormControl>
                        <Input type="password" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="confirmPassword"
                  rules={{ required: "La confirmation du mot de passe est requis" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirmer le mot de passe</FormLabel>
                      <FormControl>
                        <Input type="password" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? "Enregistrement..." : initialData ? "Mettre à jour" : "Enregistrer"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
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

interface ClientFormData {
  client_id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  date_of_birth: string;
  gender: string;
  address: string;

  profile_picture: File | string | null;
  identity_card: File | string | null;
  identity_card_type: string;

  emergency_contact: string;
  emergency_relation: string;
  emergency_phone_number: string;

  package: object;
  created_by: string;

  role: string;
  password: string;
  confirmPassword: string;
}

interface ClientFormProps {
  initialData?: ClientFormData;
  isEdit?: boolean;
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

export default function ClientForm({ initialData, isEdit = false }: ClientFormProps) {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user'))?.id;
  const [myPack, setMyPack] = useState(null);
  const [packages, setPackages] = useState([]);
  
  useEffect(()=>{
    const getPackages = async () => {
      await api.get('subscriptions/packages')
      .then((res)=>{
        setPackages(res?.data?.results)
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    getPackages();
  }, []);

  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<ClientFormData>({
    mode: 'onBlur', // ou 'onChange'
    defaultValues: initialData || {
      client_id: "",
      email: "",
      first_name: "",
      last_name: "",
      phone_number: "",
      address: "",
      date_of_birth: "",
      gender: "",
      
      profile_picture: null,
      identity_card: null,
      identity_card_type: "",

      emergency_contact: "",
      emergency_relation: "",
      emergency_phone_number: "",
      
      created_by: user,

      role: "client",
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
  const client_id = 'MA-'+month+new Date().getFullYear().toString().slice(2)+'-'+Math.random().toString().slice(2,7);

  const onSubmit = async (data: ClientFormData) => {
    setIsLoading(true)
    try {// Créer un FormData pour envoyer les fichiers
      const formData = new FormData()
      
      // Ajouter tous les champs
      Object.keys(data).forEach(key => {
        // Ajouter les fichiers s'ils existent
        if (data[key]) {
          formData.append(key, data[key])
        }
      })

      const userData = {
        first_name: formData.get('first_name'),
        last_name: formData.get('last_name'),
        email: formData.get('email'),
        role: formData.get('role'),
        password: formData.get('password'),
        confirmPassword: formData.get('confirmPassword'),
      }

      if(userData.password !== userData.confirmPassword){
        return console.log("Les mots de passe ne sont pas les même");
      }

      const resp = await api.post('auth/register/', userData, { 
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log({user: resp});

      if(resp.status === 201) {
        formData.append('client_id', client_id)
        formData.append('created_by', user)

        const resp2 = await api.post('clients/clients/', formData, { 
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        console.log({client: resp2});

        if(resp2.status === 201) {
          const res = await api.post('subscriptions/subscriptions/', {
            client: resp2?.data?.id, 
            created_by : user, 
            package: myPack?.id
          }); 
          console.log({subs: res});
        }
      }
      
      toast.success("Client créé avec succès!");
      navigate("/clients")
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
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <CardHeader>
                <CardTitle>Informations du client</CardTitle>
              </CardHeader>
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

              <CardHeader>
                <CardTitle>Choix du package</CardTitle>
              </CardHeader>
              {/* Disease Categories Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {packages?.map((pack) => {
                  const IconComponent = getIcon(pack?.icon);
                  return (
                    <Card key={pack?.id} onClick={() =>setMyPack(pack)} className={`bg-gradient-secondary shadow-green hover:shadow-glow transition-shadow cursor-pointer border ${pack?.id === myPack?.id ? "border-red-600" : "border-white"}`}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                              <IconComponent className="w-5 h-5 text-primary-foreground" />
                            </div>
                            <div> 
                              <CardTitle className="text-lg text-foreground">{pack?.name}</CardTitle>
                              <CardTitle className="text-md text-foreground">{pack?.amount}{pack?.currency==="cdf" ? "Fc" : "$"}/jour</CardTitle>
                              <CardTitle className="text-xs text-foreground opacity-50">{Number(pack?.amount) * 30}{pack?.currency==="cdf" ? "Fc" : "$"}/mois</CardTitle>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>
                  );
                })}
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
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useEffect, useRef, useState } from "react"

const formSchema = z.object({
  first_name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  last_name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  role: z.string().min(1, "Le role est requis"),
  agent_id: z.string().min(1, "L'agent id est requis"),
  email: z.string().optional(),
  phoneNumber: z.string().min(10, "Le numéro de téléphone doit contenir au moins 10 caractères"),
  gender: z.string().min(1, "Le genre est requis"),
  address: z.string().min(1, "L'adresse est requise"),
  date_of_birth: z.string().min(1, "La date de naissance est requise"),
  password: z.string().optional(),
  confirmPassword: z.string().optional(),
  // profile_picture: z.string().optional(),
  // identity_card: z.string().optional(),
}).refine((data) => {
  // Valider que si un mot de passe est fourni, il doit être confirmé
  if (data.password || data.confirmPassword) {
    return data.password === data.confirmPassword;
  }
  return true;
}, {
  message: "Les mots de passe ne correspondent pas",
  path: ["confirmPassword"],
});

interface AgentFormProps {
  initialData?: any
  onSubmit: (data: z.infer<typeof formSchema>) => void
  isLoading?: boolean
}

export function AgentForm({ initialData, onSubmit, isLoading }: AgentFormProps) {
  const profileRef = useRef();
  const identityRef = useRef();
  const [profile, setProfile] = useState(null);
  const [identity, setIdentity] = useState(null);
  const agentId = 'AG-'+Math.random().toString().slice(2,7)+new Date().getFullYear().toString().slice(2);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData || {
      first_name: "",
      last_name: "",
      email: "",
      phoneNumber: "",
      gender: "",
      address: "",
      date_of_birth: "",
      password: "",
      confirmPassword: "",
      role: "agent",
      agent_id: agentId,
      // profile_picture: null,
      // identity_card: null,
    },
  })

  // Réinitialise le formulaire quand initialData change
  useEffect(() => {
    if (initialData) {
      form.reset(initialData);
    }
  }, [initialData, form]);


  return (
    <Card>
      {/* <CardHeader>
        <CardTitle>{initialData ? "Modifier l'agent" : "Nouvel agent"}</CardTitle>
        <CardDescription>
          {initialData ? "Modifiez les informations de l'agent" : "Ajoutez un nouvel agent dans le système"}
        </CardDescription>
      </CardHeader> */}
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="first_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Prénom</FormLabel>
                    <FormControl>
                      <Input value={'yes'} placeholder="" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="last_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nom</FormLabel>
                    <FormControl>
                      <Input placeholder="" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Téléphone</FormLabel>
                    <FormControl>
                      <Input placeholder="" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Adresse</FormLabel>
                    <FormControl>
                      <Input placeholder="" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            </div>

            {!initialData && <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mot de passe</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirmation mot de passe</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* <FormField
                control={form.control}
                name="profile_picture"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Photo de profile</FormLabel>
                    <FormControl>
                      <Input type="file" {...field} onChange={e=>{field.name = e.target.files[0]}} />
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
                    <FormLabel>Carte d'identité</FormLabel>
                    <FormControl>
                      <Input type="file" {...field} onChange={e=>{field.name = e.target.files[0]}}  />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              /> */}
            </div>} 

            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? "Enregistrement..." : initialData ? "Mettre à jour" : "Enregistrer l'agent"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
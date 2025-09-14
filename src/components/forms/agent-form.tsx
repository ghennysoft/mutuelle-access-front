import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useCallback, useEffect, useState } from "react"
import api from "@/lib/axios"
import { Mail, Phone, Search, User, X } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { Skeleton } from "../ui/skeleton"
import { toast } from "sonner"
import { useNavigate } from "react-router-dom"
import { log } from "console"

const formSchema = z.object({
  user: z.string().min(1, "L'utilisateur est réquis"),
  agent_id: z.string().min(7, "Le nom doit contenir 7 caractères").max(7, "Le nom doit contenir 7 caractères"),
  is_active: z.string().optional(),
})

interface AgentFormProps {
  initialData?: any
  onSubmit: (data: z.infer<typeof formSchema>) => void
  isLoading?: boolean
}

interface User {
  id: number
  first_name: string
  last_name: string
  email: string
  phone: string
  profile_picture?: string
}

export function AgentForm({ initialData, onSubmit, isLoading }: AgentFormProps) {
  console.log(initialData);
    
  const [searchTerm, setSearchTerm] = useState("")
  const [results, setResults] = useState<User[]>([])
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData || {
      user: initialData?.user || "",
      agent_id: initialData?.agent_id || "",
      is_active: initialData?.is_active || "",
    },
  })

  // Fonction de recherche avec debounce
  const searchUsers = useCallback(async (term: string) => {
    if (!term.trim()) {
      setResults([])
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await api.get(`auth/users/search/?q=${encodeURIComponent(term)}`)
      setResults(response.data)
    } catch (err) {
      setError("Erreur lors de la recherche")
      console.error("Search error:", err)
    } finally {
      setLoading(false)
    }
  }, [])

  // Effet pour le debounce de la recherche
  useEffect(() => {
    const timer = setTimeout(() => {
      searchUsers(searchTerm)
    }, 300) // Délai de 300ms

    return () => clearTimeout(timer)
  }, [searchTerm, searchUsers])


  const navigate = useNavigate()
  const submitAgent = async (data) => {
    const agentId = 'AG-'+Math.random().toString().slice(2,7)
    setLoading(true)
    setError(null)
    try {
      data.role='agent'
      const resp2 = await api.post("agents/agents/", {user_id: data?.id, agent_id: agentId});
      const resp1 = await api.put('auth/users/'+data?.id+'/', data);
      console.log({resp1, resp2});
      
      toast.success("Agent crée avec succès!");
      navigate("/agents")
    } catch (error) {
      toast.success("Une erreur est survenu!");
      console.log({error});
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {
        !initialData
        ? <div className="container mx-auto p-6 max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle>Rechercher un utilisateur</CardTitle>
            </CardHeader>
            {!selectedUser
            ? <CardContent>
              <div className="relative">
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

              {error && (
                <div className="mt-4 p-3 bg-destructive/10 text-destructive rounded-md">
                  {error}
                </div>
              )}

              {!isLoading && results.length > 0 && (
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
            </CardContent>
            : <CardContent>
              <Card className="hover:bg-accent/50 transition-colors">
                <CardContent className="p-3 flex justify-between">
                  <div className="flex items-center">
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
                  </div>
                  <div className="cursor-pointer" onClick={() => setSelectedUser(null)}><X /></div>
                </CardContent>
              </Card>
              <Button disabled={isLoading} className="mt-3" onClick={() => submitAgent(selectedUser)}>
                Définir comme agent
              </Button>
            </CardContent>
          }
          </Card>
        </div>
        : <div className="p-6 max-w-4xl mx-auto">
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
            </CardHeader>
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
                            <Input placeholder="" {...field} />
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
                      name="phone"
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    <FormField
                      control={form.control}
                      name="occupation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Occupation</FormLabel>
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
                      name="source"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Source</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Sélectionnez une source" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="web">Site web</SelectItem>
                              <SelectItem value="social">Réseaux sociaux</SelectItem>
                              <SelectItem value="pub">Publicité</SelectItem>
                              <SelectItem value="activity">Activité</SelectItem>
                              <SelectItem value="friend">Quelqu'un</SelectItem>
                              <SelectItem value="other">Autre</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="status"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Status</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Sélectionnez un status" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="PO">Promesse officielle</SelectItem>
                              <SelectItem value="PNO">Promesse non officielle</SelectItem>
                              <SelectItem value="PN">Promesse non interessé</SelectItem>
                            </SelectContent>
                          </Select>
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
                                <SelectValue placeholder="Sélectionnez une genre" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="M">Masculin</SelectItem>
                              <SelectItem value="F">Féminin</SelectItem>
                              <SelectItem value="A">Non precisé</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="agent"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Code agent</FormLabel>
                          <FormControl>
                            <Input placeholder="" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? "Enregistrement..." : initialData ? "Mettre à jour" : "Ajouter le prospect"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      }
    </div>
  )
}
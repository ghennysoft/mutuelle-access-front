import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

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

export function AgentForm({ initialData, onSubmit, isLoading }: AgentFormProps) {
    console.log(initialData);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData || {
      user: initialData?.user || "",
      agent_id: initialData?.agent_id || "",
      is_active: initialData?.is_active || "",
    },
  })

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">
          {initialData ? "Modifier le agent" : "Nouveau agent"}
        </h1>
        <p className="text-muted-foreground">
          {initialData ? "Modifiez les informations du agent" : "Ajoutez un nouveau agent à votre portefeuille"}
        </p>
      </div>
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          {/* <CardTitle>Informations du agent</CardTitle> */}
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="user"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Recherchez un utilisateur</FormLabel>
                      <FormControl>
                        <Input placeholder="" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {/* <FormField
                  control={form.control}
                  name="agent_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nom</FormLabel>
                      <FormControl>
                        <Input placeholder="" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                /> */}
              </div>

              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? "Enregistrement..." : initialData ? "Mettre à jour" : "Ajouter le prospect"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
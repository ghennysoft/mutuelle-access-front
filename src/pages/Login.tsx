import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Link, useNavigate } from "react-router-dom"
import { Eye, EyeOff } from "lucide-react"
import { useState, useEffect } from "react"
import { useToast } from "@/hooks/use-toast"
import axios from "axios"
import { apiURL } from "@/lib/variables"

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const resp = await axios.post(apiURL+'/api/auth/login/', {email, password});
      localStorage.setItem('user', JSON.stringify(resp?.data?.user));
      localStorage.setItem('access', JSON.stringify(resp?.data?.access));
      localStorage.setItem('refresh', JSON.stringify(resp?.data?.refresh));
      location.href='/'
      toast({
      title: "Connexion réussie",
      description: "Vous êtes connecté avec succès",
        variant: "destructive",
      })
    } catch (error) {
      console.log({error});
      toast({
      title: "Erreur",
      description: "Une erreur inattendue s'est produite",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Connexion</CardTitle>
          <p className="text-gray-600">Connectez-vous à votre compte</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="text" 
                placeholder="Entrez votre email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <Input 
                  id="password" 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Entrez votre mot de passe"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox id="remember" />
                <Label htmlFor="remember" className="text-sm">Se souvenir de moi</Label>
              </div>
              <Link to="/forgot-password" className="text-sm text-blue-600 hover:underline">
                Mot de passe oublié?
              </Link>
            </div>

            {
              loading 
              ? <Button className="w-full" disabled={loading}>Connexion...</Button>
              : <Button type="submit" className="w-full" disabled={loading}>Se connecter</Button>
            }            
          </form>

          <div className="text-center text-sm">
            Vous n'avez pas de compte?{" "}
            <Link to="/register" className="text-blue-600 hover:underline font-medium">
              S'inscrire
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield, 
  Mail, 
  Phone,
  Building,
  Save,
  Key,
  Users,
  Database,
  Palette,
  Plus
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import api from "@/lib/axios";
import axios from "axios";
import { apiURL } from "@/lib/variables";
import { Link } from "react-router-dom";

export default function Settings() {
  const user = JSON.parse(localStorage.getItem('user'))
  const [profile, setProfile] = useState(user);
  const [users, setUsers] = useState([]);
  // console.log(users);  
  
  useEffect(()=>{
    const getUsers = async () => {
      await api.get('auth/users/')
      .then((res)=>{
        setUsers(res?.data?.results)
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    getUsers();
  }, []);  

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
          <SettingsIcon className="w-6 h-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Paramètres</h1>
          <p className="text-muted-foreground">Configurez votre profile et autres</p>
        </div>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="profile">Profil</TabsTrigger>
          {/* <TabsTrigger value="notifications">Notifications</TabsTrigger> */}
          <TabsTrigger value="security">Sécurité</TabsTrigger>
          <TabsTrigger value="users">Utilisateurs</TabsTrigger>
          {/* <TabsTrigger value="system">Système</TabsTrigger> */}
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>Informations personnelles</span>
              </CardTitle>
              <CardDescription>
                Gérez vos informations de profil et préférences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center space-x-6">
                <Avatar className="w-20 h-20">
                  <AvatarImage src={user?.profile_picture?.url} />
                  <AvatarFallback className="bg-gradient-primary text-primary-foreground text-lg">
                    {user?.first_name?.slice(0,1)}{user?.last_name?.slice(0,1)}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <Button variant="outline" className="hover:bg-primary/5">
                    Changer la photo
                  </Button>
                  <p className="text-sm text-muted-foreground">
                    JPG, PNG jusqu'à 2MB
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="first_name">Nom complet</Label>
                  <Input 
                    id="first_name" 
                    value={profile.first_name}
                    onChange={(e) => setProfile({...profile, first_name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last_name">Nom complet</Label>
                  <Input 
                    id="last_name" 
                    value={profile.last_name}
                    onChange={(e) => setProfile({...profile, last_name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email" 
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input 
                    id="phone"
                    value={profile.phone}
                    onChange={(e) => setProfile({...profile, phone: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Adresse</Label>
                  <Input 
                    id="address"
                    value={profile.address}
                    onChange={(e) => setProfile({...profile, address: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date_of_birth">Date de naissance</Label>
                  <Input 
                    id="date_of_birth"
                    value={profile.date_of_birth}
                    onChange={(e) => setProfile({...profile, date_of_birth: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button className="bg-gradient-primary shadow-green hover:shadow-glow">
                  <Save className="w-4 h-4 mr-2" />
                  Sauvegarder
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        {/* <TabsContent value="notifications" className="space-y-6">
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="w-5 h-5" />
                <span>Préférences de notification</span>
              </CardTitle>
              <CardDescription>
                Choisissez comment vous souhaitez être notifié
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium">Notifications email</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Recevez les notifications importantes par email
                    </p>
                  </div>
                  <Switch 
                    checked={notifications.email}
                    onCheckedChange={(checked) => setNotifications({...notifications, email: checked})}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium">Notifications SMS</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Alertes urgentes par SMS
                    </p>
                  </div>
                  <Switch 
                    checked={notifications.sms}
                    onCheckedChange={(checked) => setNotifications({...notifications, sms: checked})}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <Bell className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium">Notifications push</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Notifications en temps réel sur votre navigateur
                    </p>
                  </div>
                  <Switch 
                    checked={notifications.push}
                    onCheckedChange={(checked) => setNotifications({...notifications, push: checked})}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <SettingsIcon className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium">Rapports automatiques</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Recevez les rapports périodiques par email
                    </p>
                  </div>
                  <Switch 
                    checked={notifications.reports}
                    onCheckedChange={(checked) => setNotifications({...notifications, reports: checked})}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent> */}

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5" />
                <span>Sécurité</span>
              </CardTitle>
              <CardDescription>
                Gérez la sécurité de votre compte
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current-password">Mot de passe actuel</Label>
                  <Input id="current-password" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password">Nouveau mot de passe</Label>
                  <Input id="new-password" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirmer le mot de passe</Label>
                  <Input id="confirm-password" type="password" />
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <h3 className="font-medium text-foreground">Authentification à deux facteurs</h3>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">2FA activée</p>
                    <p className="text-sm text-muted-foreground">
                      Votre compte est protégé par l'authentification à deux facteurs
                    </p>
                  </div>
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                    Activé
                  </Badge>
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button className="bg-gradient-primary shadow-green hover:shadow-glow">
                  <Key className="w-4 h-4 mr-2" />
                  Modifier le mot de passe
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-6">
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <div className="flex justify-between items-center">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>Gestion des utilisateurs</span>
                </CardTitle>
                <CardDescription>
                  Gérez les accès et permissions des utilisateurs
                </CardDescription>
              </CardHeader>
              <Link to="/user/add">
                <Button className="bg-gradient-primary shadow-green hover:shadow-glow">
                  <Plus className="w-4 h-4 mr-2" />
                  Ajouter un utilisateur
                </Button>
              </Link>
            </div>
            <CardContent>
              <div className="space-y-4">
                {
                  users?.length!=0
                  ? users?.map((user, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Avatar>
                            <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                              {user?.first_name?.slice(0,1)}{user?.last_name?.slice(0,1)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{user?.first_name} {user?.last_name}</p>
                            <p className="text-sm text-muted-foreground">{user?.email}</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="bg-red-100 text-red-800 border-red-200">
                          {user?.role}
                        </Badge>
                      </div>
                  ))
                  : <h3>Aucun utilisateur</h3>
                }
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System Tab */}
        {/* <TabsContent value="system" className="space-y-6">
          <Card className="bg-gradient-secondary border-0 shadow-green">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Database className="w-5 h-5" />
                <span>Configuration système</span>
              </CardTitle>
              <CardDescription>
                Paramètres généraux du système
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="company">Nom de l'entreprise</Label>
                  <Input id="company" value="AssureCRM Solutions" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Devise</Label>
                  <Input id="currency" value="EUR (€)" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Fuseau horaire</Label>
                  <Input id="timezone" value="Europe/Paris" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="language">Langue</Label>
                  <Input id="language" value="Français" />
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Palette className="w-5 h-5 text-muted-foreground" />
                  <h3 className="font-medium text-foreground">Apparence</h3>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg text-center cursor-pointer hover:border-primary">
                    <div className="w-full h-20 bg-gradient-primary rounded mb-2"></div>
                    <p className="text-sm font-medium">Thème vert</p>
                  </div>
                  <div className="p-4 border rounded-lg text-center cursor-pointer hover:border-primary opacity-50">
                    <div className="w-full h-20 bg-blue-500 rounded mb-2"></div>
                    <p className="text-sm font-medium">Thème bleu</p>
                  </div>
                  <div className="p-4 border rounded-lg text-center cursor-pointer hover:border-primary opacity-50">
                    <div className="w-full h-20 bg-purple-500 rounded mb-2"></div>
                    <p className="text-sm font-medium">Thème violet</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent> */}
      </Tabs>
    </div>
  );
}
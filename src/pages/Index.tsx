import { StatsCards } from "@/components/dashboard/stats-cards";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { PoliciesChart } from "@/components/dashboard/policies-chart";
import { RecentActivities } from "@/components/dashboard/recent-activities";
import { TrendingUp, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import crmHero from "@/assets/crm-hero.jpg";
import { useEffect, useState } from "react";
import api from "@/lib/axios";

const Index = () => {
  const user = JSON.parse(localStorage.getItem('user'))
  const [profile, setProfile] = useState(user);
  const [users, setUsers] = useState([]);
  console.log(users);  
  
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

  const [dashboard, setPaiements] = useState([]);
  useEffect(()=>{
    const getPaiements = async () => {
      await api.get('core/')
      .then((res)=>{
        setPaiements(res?.data)
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    getPaiements();
  }, []); 

  return (
    <div className="p-6 space-y-6 mx-auto">
      <h1 className="text-2xl font-bold mb-2">
            Bonjour {user?.first_name} {user?.last_name}
          </h1>
      {/* Hero Section */}
      {/* <div className="relative overflow-hidden rounded-2xl bg-gradient-primary p-8 text-primary-foreground shadow-glow">
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${crmHero})` }}
        />
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">
            Tableau de bord MAS
          </h1>
          <p className="text-primary-foreground/80 mb-6 max-w-2xl">
            Gérez efficacement vos clients, polices et sinistres avec notre plateforme intégrée. 
            Suivez vos performances en temps réel et optimisez votre activité d'assurance.
          </p>
          <div className="flex gap-4">
            <Button variant="secondary" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              <TrendingUp className="w-4 h-4 mr-2" />
              Voir les rapports
            </Button>
            <Button variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
              <Calendar className="w-4 h-4 mr-2" />
              Planifier une réunion
            </Button>
          </div>
        </div>
      </div> */}

      {/* Stats Cards */}
      <StatsCards dashboard={dashboard} />

      {/* Charts Grid */}
      {/* <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <RevenueChart />
        <PoliciesChart />
      </div> */}

      {/* Recent Activities */}
      {/* <RecentActivities /> */}
    </div>
  );
};

export default Index;

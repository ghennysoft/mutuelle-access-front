import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/components/ui/sidebar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppSidebar } from "@/components/app-sidebar";
import { Header } from "@/components/layout/header";
import Index from "./pages/Index";
import Agents from "./pages/Agents";
import AgentAdd from "./pages/AgentAdd";
import AgentDetail from "./pages/AgentDetail";
import AgentEdit from "./pages/AgentEdit";
import Clients from "./pages/Clients";
import ClientAdd from "./pages/ClientAdd";
import ClientDetail from "./pages/ClientDetail";
import ClientEdit from "./pages/ClientEdit";
import Souscriptions from "./pages/Souscriptions";
import SouscriptionDetail from "./pages/SouscriptionDetail";
import Policies from "./pages/Policies";
import PolicyAdd from "./pages/PolicyAdd";
import PolicyDetail from "./pages/PolicyDetail";
import PolicyEdit from "./pages/PolicyEdit";
import Claims from "./pages/Claims";
import ClaimDetail from "./pages/ClaimDetail";
import ClaimAdd from "./pages/ClaimAdd";
import ClaimEdit from "./pages/ClaimEdit";
import Leads from "./pages/Leads";
import LeadAdd from "./pages/LeadAdd";
import LeadDetail from "./pages/LeadDetail";
import LeadEdit from "./pages/LeadEdit";
import Reports from "./pages/Reports";
import Sales from "./pages/Sales";
import SaleDetail from "./pages/SaleDetail";
import SaleAdd from "./pages/SaleAdd";
import SaleEdit from "./pages/SaleEdit";
import Invoice from "./pages/Invoice";
import Schedule from "./pages/Schedule";
import AppointmentDetail from "./pages/AppointentDetail";
import AppointmentAdd from "./pages/AppointentAdd";
import AppointmentEdit from "./pages/AppointentEdit";
import Hospitals from "./pages/Hospitals";
import HospitalDetail from "./pages/HospitalDetail";
import HospitalAdd from "./pages/HospitalAdd";
import HospitalEdit from "./pages/HospitalEdit";
import Diseases from "./pages/Diseases";
import DiseaseDetail from "./pages/DiseaseDetail";
import DiseaseAdd from "./pages/DiseaseAdd";
import DiseaseEdit from "./pages/DiseaseEdit";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import UserAdd from "./pages/UserAdd";
import Users from "./pages/Users";
import UserDetail from "./pages/UserDetail";
import UserEdit from "./pages/UserEdit";

const queryClient = new QueryClient();
const token = localStorage.getItem('access')

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        {/* Auth routes - no layout */}
        { !token && <Routes>
          <Route path="*" element={<Navigate to={'/login'} />} />
          <Route path="/login" element={<Login />} />
          {/* <Route path="/register" element={<Register />} /> */}
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Routes>}

        { token && <SidebarProvider>
          <div className="min-h-screen flex w-full bg-background">
            <AppSidebar />
            <div className="flex-1 flex flex-col">
              <Header />
              <main className="flex-1 overflow-auto"> 
                <Routes>
                  {/* App routes - with layout */}
                  <Route path="*" element={<Navigate to={'/'} />} />
                  <Route path="/" element={<Index />} />
                  <Route path="/users/" element={<Users />} />
                  <Route path="/users/add" element={<UserAdd />} />
                  <Route path="/users/:id/edit" element={<UserEdit />} />
                  <Route path="/users/:id" element={<UserDetail />} />
                  <Route path="/agents" element={<Agents />} />
                  <Route path="/agents/add" element={<AgentAdd />} />
                  {/* <Route path="/agents/:id/edit" element={<AgentEdit />} /> */}
                  <Route path="/agents/:id" element={<AgentDetail />} />
                  <Route path="/clients" element={<Clients />} />
                  <Route path="/clients/add" element={<ClientAdd />} />
                  <Route path="/clients/:id" element={<ClientDetail />} />
                  <Route path="/clients/:id/edit" element={<ClientEdit />} />
                  <Route path="/souscriptions" element={<Souscriptions />} />
                  <Route path="/souscriptions/:id" element={<SouscriptionDetail />} />
                  <Route path="/policies" element={<Policies />} />
                  <Route path="/policies/add" element={<PolicyAdd />} />
                  <Route path="/policies/:id" element={<PolicyDetail />} />
                  <Route path="/policies/:id/edit" element={<PolicyEdit />} />
                  <Route path="/claims" element={<Claims />} />
                  <Route path="/claims/add" element={<ClaimAdd />} />
                  <Route path="/claims/:id" element={<ClaimDetail />} />
                  <Route path="/claims/:id/edit" element={<ClaimEdit />} />
                  <Route path="/leads" element={<Leads />} />
                  <Route path="/leads/add" element={<LeadAdd />} />
                  <Route path="/leads/:id" element={<LeadDetail />} />
                  <Route path="/leads/:id/edit" element={<LeadEdit />} />
                  <Route path="/reports" element={<Reports />} />
                  <Route path="/sales" element={<Sales />} />
                  <Route path="/sales/add" element={<SaleAdd />} />
                  <Route path="/sales/:id" element={<SaleDetail />} />
                  <Route path="/sales/:id/edit" element={<SaleEdit />} />
                  <Route path="/invoice/:id" element={<Invoice />} />
                  <Route path="/schedule" element={<Schedule />} />
                  <Route path="/schedule/:id" element={<AppointmentDetail />} />
                  <Route path="/schedule/add" element={<AppointmentAdd />} />
                  <Route path="/schedule/:id/edit" element={<AppointmentEdit />} />
                  <Route path="/hospitals" element={<Hospitals />} />
                  <Route path="/hospitals/:id" element={<HospitalDetail />} />
                  <Route path="/hospitals/add" element={<HospitalAdd />} />
                  <Route path="/hospitals/:id/edit" element={<HospitalEdit />} />
                  <Route path="/diseases" element={<Diseases />} />
                  <Route path="/diseases/:id" element={<DiseaseDetail />} />
                  <Route path="/diseases/add" element={<DiseaseAdd />} />
                  <Route path="/diseases/:id/edit" element={<DiseaseEdit />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
            </div>
          </div>
        </SidebarProvider>}
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

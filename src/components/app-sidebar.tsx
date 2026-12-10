import {
  LayoutDashboard,
  Users,
  Shield,
  Banknote,
  AlertTriangle,
  TrendingUp,
  FileText,
  Settings,
  Phone,
  DollarSign,
  Calendar,
  Building,
  Activity,
  Tags
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const mainItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Managers", url: "/managers", icon: Tags },
  // { title: "Agents", url: "/agents", icon: Tags },
  { title: "Clients", url: "/clients", icon: Shield },
  { title: "Dépôts", url: "/deposits", icon: Banknote },
  { title: "Paiements", url: "/sales", icon: DollarSign },
  { title: "Utilisateurs", url: "/users", icon: Users },
  // { title: "Sinistres", url: "/claims", icon: AlertTriangle },
  // { title: "Prospects", url: "/leads", icon: Phone },
  // { title: "Agenda", url: "/schedule", icon: Calendar },
];

const agentItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Clients", url: "/clients", icon: Shield },
  { title: "Dépôts", url: "/deposits", icon: Banknote },
  { title: "Paiements", url: "/sales", icon: DollarSign },
  // { title: "Packages", url: "/souscriptions", icon: Tags },
  { title: "Agents", url: "/agents", icon: Users },
  // { title: "Sinistres", url: "/claims", icon: AlertTriangle },
  // { title: "Prospects", url: "/leads", icon: Phone },
  // { title: "Agenda", url: "/schedule", icon: Calendar },
];

const managerItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Clients", url: "/clients", icon: Shield },
  { title: "Paiements", url: "/sales", icon: DollarSign },
  // { title: "Packages", url: "/souscriptions", icon: Tags },
  // { title: "Agents", url: "/agents", icon: Users },
  // { title: "Sinistres", url: "/claims", icon: AlertTriangle },
  // { title: "Prospects", url: "/leads", icon: Phone },
  // { title: "Agenda", url: "/schedule", icon: Calendar },
];

const analyticsItems = [
  // { title: "Rapports", url: "/reports", icon: FileText },
  { title: "Paiements", url: "/sales", icon: DollarSign },
  // { title: "Analyses", url: "/analytics", icon: TrendingUp },
];

const partnerItems = [
  { title: "Hôpitaux partenaires", url: "/hospitals", icon: Building },
  { title: "Maladies couvertes", url: "/diseases", icon: Activity },
];

const systemItems = [
  { title: "Paramètres", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const collapsed = state === "collapsed";

  const userRole = JSON.parse(localStorage.getItem('user'))?.role;

  const isActive = (path: string) => {
    if (path === "/" && currentPath === "/") return true;
    if (path !== "/" && currentPath.startsWith(path)) return true;
    return false;
  };

  const getNavCls = (path: string) =>
    isActive(path) 
      ? "bg-gradient-primary text-primary-foreground font-medium shadow-green hover:shadow-glow transition-all duration-300" 
      : "hover:bg-accent/50 transition-colors duration-200";

  return (
    <Sidebar
      className={`${collapsed ? "w-14" : "w-64"} transition-all duration-300 border-r bg-gradient-secondary`}
      collapsible="icon"
    >
      <SidebarContent className="p-3">
        {/* Logo */}
        <div className={`flex items-center mb-6 ${collapsed ? "justify-center" : "px-3"}`}>
          <img src="/logo.jpg" width={50} alt="logo Mutuelle Access" />
          {!collapsed && (
            <div className="ml-3">
              <h1 className="text-lg font-bold text-foreground" style={{lineHeight: "15px"}}>Mutuelle Access</h1>
              <p className="text-xs text-muted-foreground">Solutions d'assurance</p>
            </div>
          )}
        </div>

        {
          userRole==='admin' &&
          <>
            {/* Main Navigation */}
            <SidebarGroup>
              <SidebarGroupLabel className={collapsed ? "sr-only" : "text-muted-foreground text-xs font-medium mb-2"}>
                Navigation principale
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-1">
                  {mainItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <NavLink 
                          to={item.url} 
                          end={item.url === "/"}
                          className={`${getNavCls(item.url)} flex items-center p-3 rounded-lg`}
                        >
                          <item.icon className="w-5 h-5 shrink-0" />
                          {!collapsed && <span className="ml-3">{item.title}</span>}
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* Analytics */}
            {/* <SidebarGroup>
              <SidebarGroupLabel className={collapsed ? "sr-only" : "text-muted-foreground text-xs font-medium mb-2"}>
                Ventes
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-1">
                  {analyticsItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <NavLink 
                          to={item.url} 
                          className={`${getNavCls(item.url)} flex items-center p-3 rounded-lg`}
                        >
                          <item.icon className="w-5 h-5 shrink-0" />
                          {!collapsed && <span className="ml-3">{item.title}</span>}
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup> */}

            {/* Partners */}
            {/* <SidebarGroup>
              <SidebarGroupLabel className={collapsed ? "sr-only" : "text-muted-foreground text-xs font-medium mb-2"}>
                Partenaires
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-1">
                  {partnerItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <NavLink 
                          to={item.url} 
                          className={`${getNavCls(item.url)} flex items-center p-3 rounded-lg`}
                        >
                          <item.icon className="w-5 h-5 shrink-0" />
                          {!collapsed && <span className="ml-3">{item.title}</span>}
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup> */}

            {/* System */}
            <SidebarGroup>
              <SidebarGroupLabel className={collapsed ? "sr-only" : "text-muted-foreground text-xs font-medium mb-2"}>
                Système
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {systemItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <NavLink 
                          to={item.url} 
                          className={`${getNavCls(item.url)} flex items-center p-3 rounded-lg`}
                        >
                          <item.icon className="w-5 h-5 shrink-0" />
                          {!collapsed && <span className="ml-3">{item.title}</span>}
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </>
        }

        {
          userRole==='agent' &&
          <>
            {/* Main Navigation */}
            <SidebarGroup>
              <SidebarGroupLabel className={collapsed ? "sr-only" : "text-muted-foreground text-xs font-medium mb-2"}>
                Navigation principale
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-1">
                  {agentItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <NavLink 
                          to={item.url} 
                          end={item.url === "/"}
                          className={`${getNavCls(item.url)} flex items-center p-3 rounded-lg`}
                        >
                          <item.icon className="w-5 h-5 shrink-0" />
                          {!collapsed && <span className="ml-3">{item.title}</span>}
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* System */}
            <SidebarGroup>
              <SidebarGroupLabel className={collapsed ? "sr-only" : "text-muted-foreground text-xs font-medium mb-2"}>
                Système
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {systemItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <NavLink 
                          to={item.url} 
                          className={`${getNavCls(item.url)} flex items-center p-3 rounded-lg`}
                        >
                          <item.icon className="w-5 h-5 shrink-0" />
                          {!collapsed && <span className="ml-3">{item.title}</span>}
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </>
        }

        {
          userRole==='manager' &&
          <>
            {/* Main Navigation */}
            <SidebarGroup>
              <SidebarGroupLabel className={collapsed ? "sr-only" : "text-muted-foreground text-xs font-medium mb-2"}>
                Navigation principale
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-1">
                  {agentItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <NavLink 
                          to={item.url} 
                          end={item.url === "/"}
                          className={`${getNavCls(item.url)} flex items-center p-3 rounded-lg`}
                        >
                          <item.icon className="w-5 h-5 shrink-0" />
                          {!collapsed && <span className="ml-3">{item.title}</span>}
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* System */}
            <SidebarGroup>
              <SidebarGroupLabel className={collapsed ? "sr-only" : "text-muted-foreground text-xs font-medium mb-2"}>
                Système
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {systemItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <NavLink 
                          to={item.url} 
                          className={`${getNavCls(item.url)} flex items-center p-3 rounded-lg`}
                        >
                          <item.icon className="w-5 h-5 shrink-0" />
                          {!collapsed && <span className="ml-3">{item.title}</span>}
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </>
        }
      </SidebarContent>
    </Sidebar>
  );
}

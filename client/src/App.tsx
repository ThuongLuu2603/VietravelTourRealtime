import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { RoleProvider } from "@/contexts/RoleContext";
import { RoleSelector } from "@/components/RoleSelector";
import { ThemeToggle } from "@/components/ThemeToggle";
import NotFound from "@/pages/not-found";
import BusinessHealth from "@/pages/BusinessHealth";
import ServiceRepository from "@/pages/ServiceRepository";
import Contracts from "@/pages/Contracts";
import Planning from "@/pages/Planning";
import Products from "@/pages/Products";
import Customers from "@/pages/Customers";
import Branches from "@/pages/Branches";
import Financial from "@/pages/Financial";
import Risk from "@/pages/Risk";
import Campaigns from "@/pages/Campaigns";
import Admin from "@/pages/Admin";

function Router() {
  return (
    <Switch>
      <Route path="/" component={BusinessHealth} />
      <Route path="/service-repository" component={ServiceRepository} />
      <Route path="/contracts" component={Contracts} />
      <Route path="/planning" component={Planning} />
      <Route path="/products" component={Products} />
      <Route path="/customers" component={Customers} />
      <Route path="/branches" component={Branches} />
      <Route path="/financial" component={Financial} />
      <Route path="/risk" component={Risk} />
      <Route path="/campaigns" component={Campaigns} />
      <Route path="/admin" component={Admin} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <RoleProvider>
          <SidebarProvider style={style as React.CSSProperties}>
            <div className="flex h-screen w-full">
              <AppSidebar />
              <div className="flex flex-col flex-1 overflow-hidden">
                <header className="flex items-center justify-between p-4 border-b bg-background sticky top-0 z-10">
                  <div className="flex items-center gap-4">
                    <SidebarTrigger data-testid="button-sidebar-toggle" />
                    <div className="hidden md:block">
                      <h2 className="text-lg font-semibold text-foreground">
                        Dashboard Vietravel
                      </h2>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <RoleSelector />
                    <ThemeToggle />
                  </div>
                </header>
                <main className="flex-1 overflow-auto p-6 bg-background">
                  <Router />
                </main>
              </div>
            </div>
          </SidebarProvider>
        </RoleProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

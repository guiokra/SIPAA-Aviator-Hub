import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

// Pages
import Home from "@/pages/home";
import Relprev from "@/pages/relprev";
import Fgr from "@/pages/fgr";
import MapaRisco from "@/pages/mapa-risco";
import PortalNotificacao from "@/pages/portal-notificacao";
import CuidadosAcidente from "@/pages/cuidados-acidente";
import LocaisAbastecimento from "@/pages/locais-abastecimento";
import MementoMeteo from "@/pages/memento-meteo";
import FaunaAerodromos from "@/pages/fauna-aerodromos";
import NormasCavex from "@/pages/normas-cavex";
import PlanejeVoo from "@/pages/planeje-voo";
import Admin from "@/pages/admin";

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow flex flex-col relative">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/relprev" component={Relprev} />
          <Route path="/fgr" component={Fgr} />
          <Route path="/mapa-risco" component={MapaRisco} />
          <Route path="/portal-notificacao" component={PortalNotificacao} />
          <Route path="/cuidados-acidente" component={CuidadosAcidente} />
          <Route path="/locais-abastecimento" component={LocaisAbastecimento} />
          <Route path="/memento-meteo" component={MementoMeteo} />
          <Route path="/fauna-aerodromos" component={FaunaAerodromos} />
          <Route path="/normas-cavex" component={NormasCavex} />
          <Route path="/planeje-voo" component={PlanejeVoo} />
          <Route path="/admin" component={Admin} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

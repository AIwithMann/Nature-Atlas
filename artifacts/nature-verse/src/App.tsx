import { ThemeProvider } from "next-themes";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import LandingPage from "@/pages/LandingPage";
import EncyclopediaPage from "@/pages/EncyclopediaPage";
import CategoryPage from "@/pages/CategoryPage";
import SpeciesDetailPage from "@/pages/SpeciesDetailPage";
import ConservationDetailPage from "@/pages/ConservationDetailPage";
import AIAssistantPage from "@/pages/AIAssistantPage";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/encyclopedia" component={EncyclopediaPage} />
      <Route path="/category/:id" component={CategoryPage} />
      <Route path="/species/:id" component={SpeciesDetailPage} />
      <Route path="/conservation/:id" component={ConservationDetailPage} />
      <Route path="/ai-assistant" component={AIAssistantPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, "") || ""}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;

import { useEffect } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch, useLocation } from "wouter";
import BookingForm from "./components/BookingForm";
import ErrorBoundary from "./components/ErrorBoundary";
import Footer from "./components/Footer";
import SiteHeader from "./components/SiteHeader";
import { ThemeProvider } from "./contexts/ThemeContext";
import { navigation } from "./data/navigation";
import Catalogue from "./pages/Catalogue";
import Champion from "./pages/Champion";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Palmares from "./pages/Palmares";
import Salle from "./pages/Salle";

const pages = [
  { path: "/", component: Home },
  { path: "/champion", component: Champion },
  { path: "/palmares", component: Palmares },
  { path: "/salle", component: Salle },
  { path: "/catalogue", component: Catalogue },
  { path: "/contact", component: Contact },
  { path: "/reservation", component: BookingForm },
];

function Router() {
  const [location] = useLocation();
  const pathname = location.replace(/\/$/, "") || "/";

  useEffect(() => {
    const page = navigation.find((item) => item.href === pathname);
    document.title = `${page?.label ?? "Page introuvable"} | Patati Patata`;
    if (pathname !== "/") return;

    const oldSection = window.location.hash.slice(1);
    const destination =
      oldSection === "boutique" ? "/catalogue" : `/${oldSection}`;
    if (oldSection && navigation.some((item) => item.href === destination)) {
      window.location.replace(destination);
    }
  }, [pathname]);

  return (
    <div id="top" className="min-h-screen bg-[#111113] text-[#f4eee5]">
      <SiteHeader pathname={pathname} />
      <main>
        <Switch>
          {pages.map((page) => (
            <Route
              key={page.path}
              path={page.path}
              component={page.component}
            />
          ))}
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

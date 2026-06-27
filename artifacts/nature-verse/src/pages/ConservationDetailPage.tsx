import { useLocation, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle, AlertTriangle, Thermometer, Trees, Waves, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { conservationCards } from "@/lib/data";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Thermometer, Trees, Waves, Shield, AlertTriangle,
};

export default function ConservationDetailPage() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const card = conservationCards.find((c) => c.id === params.id);

  if (!card) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 pt-24 pb-16 container mx-auto px-6">
          <h1 className="text-3xl font-bold">Page not found</h1>
          <Button className="mt-4" onClick={() => setLocation("/")}>Go Home</Button>
        </main>
        <Footer />
      </div>
    );
  }

  const Icon = iconMap[card.icon] || Shield;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Button
              variant="ghost"
              className="mb-6 gap-2 text-muted-foreground hover:text-foreground"
              onClick={() => setLocation("/")}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-primary/15 flex items-center justify-center">
                <Icon className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground">{card.title}</h1>
            </div>

            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              {card.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-card rounded-2xl border border-border p-8"
              >
                <h2 className="text-xl font-bold text-foreground mb-5 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                  Key Facts
                </h2>
                <ul className="space-y-3">
                  {card.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-card rounded-2xl border border-border p-8"
              >
                <h2 className="text-xl font-bold text-foreground mb-5 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  How You Can Help
                </h2>
                <ul className="space-y-3">
                  {card.actions.map((action, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-3 h-3 text-primary" />
                      </span>
                      {action}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            <div className="text-center">
              <Button
                className="rounded-full px-8 h-12"
                onClick={() => setLocation("/")}
              >
                Explore More Conservation Topics
              </Button>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

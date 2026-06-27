import { useLocation, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Clock, Weight, Ruler, Utensils, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { allSpecies } from "@/lib/data";

export default function SpeciesDetailPage() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const species = allSpecies.find((s) => s.id === params.id);

  if (!species) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 pt-24 pb-16 container mx-auto px-6">
          <h1 className="text-3xl font-bold">Species not found</h1>
          <Button className="mt-4" onClick={() => setLocation("/encyclopedia")}>
            Browse Encyclopedia
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Button
              variant="ghost"
              className="mb-6 gap-2 text-muted-foreground hover:text-foreground"
              onClick={() => setLocation("/encyclopedia")}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Encyclopedia
            </Button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/3]"
              >
                <img
                  src={species.image}
                  alt={species.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                  <Badge className="bg-white/90 text-black border-none backdrop-blur-sm mb-2">
                    {species.habitat}
                  </Badge>
                  <h1 className="text-3xl md:text-4xl font-bold text-white">{species.name}</h1>
                  <p className="text-white/80 italic">{species.scientific}</p>
                </div>
              </motion.div>

              {/* Details */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Badge variant="outline" className={`text-base px-4 py-1 ${species.statusColor}`}>
                    {species.status}
                  </Badge>
                  <span className="text-sm text-muted-foreground">{species.category}</span>
                </div>

                <h2 className="text-2xl font-bold text-foreground mb-4">About</h2>
                <p className="text-muted-foreground leading-relaxed mb-8">{species.longDesc}</p>

                <h2 className="text-2xl font-bold text-foreground mb-4">Key Facts</h2>
                <div className="grid grid-cols-2 gap-4">
                  {species.diet && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50">
                      <Utensils className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Diet</p>
                        <p className="text-sm font-medium text-foreground">{species.diet}</p>
                      </div>
                    </div>
                  )}
                  {species.lifespan && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50">
                      <Clock className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Lifespan</p>
                        <p className="text-sm font-medium text-foreground">{species.lifespan}</p>
                      </div>
                    </div>
                  )}
                  {species.weight && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50">
                      <Weight className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Weight</p>
                        <p className="text-sm font-medium text-foreground">{species.weight}</p>
                      </div>
                    </div>
                  )}
                  {species.height && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50">
                      <Ruler className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Size</p>
                        <p className="text-sm font-medium text-foreground">{species.height}</p>
                      </div>
                    </div>
                  )}
                  {species.location && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 col-span-2">
                      <MapPin className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Location</p>
                        <p className="text-sm font-medium text-foreground">{species.location}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-8 flex gap-3">
                  <Button
                    className="rounded-full gap-2"
                    onClick={() => setLocation("/encyclopedia")}
                  >
                    <Globe2 className="w-4 h-4" />
                    Browse More Species
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

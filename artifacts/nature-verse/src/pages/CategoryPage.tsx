import { useLocation, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Leaf, Bug, Fish, Globe, Flower2, Shell, Wind, Bird, TestTube2, PawPrint } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { allSpecies, categories } from "@/lib/data";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Leaf, Bug, Fish, Globe, Flower2, Shell, Wind, Bird, TestTube2, PawPrint,
};

export default function CategoryPage() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const categoryId = params.id;

  const category = categories.find((c) => c.id === categoryId);
  const speciesList = allSpecies.filter((s) =>
    category ? s.category === category.name : false
  );

  const Icon = category ? iconMap[category.icon] || Leaf : Leaf;

  if (!category) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 pt-24 pb-16 container mx-auto px-6">
          <h1 className="text-3xl font-bold">Category not found</h1>
          <Button className="mt-4" onClick={() => setLocation("/")}>Go Home</Button>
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
              onClick={() => setLocation("/")}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>

            <div className="flex items-center gap-4 mb-3">
              <div className="w-14 h-14 rounded-2xl bg-primary/15 flex items-center justify-center">
                <Icon className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground">{category.name}</h1>
                <p className="text-muted-foreground">{category.desc}</p>
              </div>
            </div>

            <p className="text-muted-foreground text-sm mb-10 mt-4">
              {speciesList.length} species in this category
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {speciesList.map((species, i) => (
                <motion.div
                  key={species.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-1"
                  onClick={() => setLocation(`/species/${species.id}`)}
                >
                  <div className="relative h-52 overflow-hidden">
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                    <img
                      src={species.image}
                      alt={species.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <Badge className="absolute top-3 left-3 z-20 bg-white/90 text-black border-none backdrop-blur-sm">
                      {species.habitat}
                    </Badge>
                  </div>
                  <div className="p-5">
                    <p className="text-xs italic text-muted-foreground mb-1">{species.scientific}</p>
                    <h3 className="text-xl font-bold text-card-foreground mb-2">{species.name}</h3>
                    <Badge variant="outline" className={species.statusColor}>
                      {species.status}
                    </Badge>
                    <p className="text-muted-foreground text-sm mt-3 line-clamp-2">{species.desc}</p>
                    <div className="mt-4 flex items-center text-sm font-medium text-primary gap-1 group-hover:gap-2 transition-all">
                      Learn More <span>→</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {speciesList.length === 0 && (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">
                  Species in this category are being added. Check back soon!
                </p>
                <Button className="mt-4 rounded-full" onClick={() => setLocation("/encyclopedia")}>
                  Browse All Species
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

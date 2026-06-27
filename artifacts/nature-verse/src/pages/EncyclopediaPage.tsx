import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Search, ArrowLeft, Filter, Leaf, Bug, Fish, Globe, Flower2, Shell, Wind, Bird, TestTube2, PawPrint } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { allSpecies, categories } from "@/lib/data";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Leaf, Bug, Fish, Globe, Flower2, Shell, Wind, Bird, TestTube2, PawPrint,
};

export default function EncyclopediaPage() {
  const [, setLocation] = useLocation();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filtered = allSpecies.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.scientific.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory ? s.category === activeCategory : true;
    return matchesSearch && matchesCategory;
  });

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

            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">
              Explore the Encyclopedia
            </h1>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl">
              Search and browse through thousands of species across every kingdom of life. Filter by category or search by name.
            </p>

            <div className="flex flex-col md:flex-row gap-4 mb-10">
              <div className="relative flex-1 max-w-xl">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search species, scientific names..."
                  className="pl-10 rounded-full h-12"
                />
              </div>
              {activeCategory && (
                <Button
                  variant="outline"
                  className="rounded-full gap-2"
                  onClick={() => setActiveCategory(null)}
                >
                  <Filter className="w-4 h-4" />
                  Clear filter: {activeCategory}
                </Button>
              )}
            </div>

            {/* Category pills */}
            <div className="flex flex-wrap gap-2 mb-10">
              {categories.map((cat) => {
                const Icon = iconMap[cat.icon] || Leaf;
                const isActive = activeCategory === cat.name;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(isActive ? null : cat.name)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                      isActive
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-foreground border-border hover:border-primary/50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {cat.name}
                  </button>
                );
              })}
            </div>

            {/* Results count */}
            <p className="text-muted-foreground text-sm mb-6">
              {filtered.length} species found
            </p>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((species, i) => (
                <motion.div
                  key={species.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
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

            {filtered.length === 0 && (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">No species found matching your search.</p>
                <Button
                  variant="outline"
                  className="mt-4 rounded-full"
                  onClick={() => { setSearch(""); setActiveCategory(null); }}
                >
                  Clear Filters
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

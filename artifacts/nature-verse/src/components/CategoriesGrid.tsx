import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ArrowRight, Leaf, Bug, Fish, Globe, Flower2, Shell, Bird, TestTube2, Wind, PawPrint } from "lucide-react";

const categories = [
  { name: "Animals", icon: PawPrint, color: "bg-orange-100 dark:bg-orange-950/50 text-orange-600" },
  { name: "Plants", icon: Leaf, color: "bg-green-100 dark:bg-green-950/50 text-green-600" },
  { name: "Insects", icon: Bug, color: "bg-yellow-100 dark:bg-yellow-950/50 text-yellow-600" },
  { name: "Marine Life", icon: Fish, color: "bg-blue-100 dark:bg-blue-950/50 text-blue-600" },
  { name: "Ecosystems", icon: Globe, color: "bg-indigo-100 dark:bg-indigo-950/50 text-indigo-600" },
  { name: "Flowers", icon: Flower2, color: "bg-pink-100 dark:bg-pink-950/50 text-pink-600" },
  { name: "Fungi", icon: Shell, color: "bg-purple-100 dark:bg-purple-950/50 text-purple-600" },
  { name: "Reptiles", icon: Wind, color: "bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600" },
  { name: "Birds", icon: Bird, color: "bg-sky-100 dark:bg-sky-950/50 text-sky-600" },
  { name: "Medicinal", icon: TestTube2, color: "bg-teal-100 dark:bg-teal-950/50 text-teal-600" },
];

export default function CategoriesGrid() {
  const [, setLocation] = useLocation();
  return (
    <section id="categories" className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Explore by Category</h2>
          <p className="text-muted-foreground text-lg">
            Dive into the immense diversity of our planet. From the deepest oceans to the tallest canopies.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative rounded-2xl bg-card border border-border p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col items-center text-center"
                onClick={() => setLocation(`/category/${category.id}`)}
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${category.color} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="font-semibold text-lg text-card-foreground mb-2">{category.name}</h3>
                
                <div className="mt-auto flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
                  Explore <ArrowRight className="ml-1 w-4 h-4" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

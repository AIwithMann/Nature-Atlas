import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Thermometer, AlertTriangle, Trees, Waves, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const cards = [
  {
    icon: Thermometer,
    title: "Climate Change",
    description:
      "Rising global temperatures are reshaping ecosystems, shifting species ranges, and threatening habitats that took millennia to form.",
    color: "from-orange-500/20 to-red-500/10",
    iconColor: "text-orange-500",
    borderColor: "border-orange-500/20",
  },
  {
    icon: AlertTriangle,
    title: "Endangered Species",
    description:
      "Over 40,000 species are currently threatened with extinction. Every loss is an irreversible unraveling of our planet's living web.",
    color: "from-red-500/20 to-rose-500/10",
    iconColor: "text-red-500",
    borderColor: "border-red-500/20",
  },
  {
    icon: Trees,
    title: "Forest Conservation",
    description:
      "Forests cover 31% of Earth's land and absorb 2.6 billion tonnes of CO₂ annually. They are our planet's lungs — and they're disappearing.",
    color: "from-primary/20 to-emerald-500/10",
    iconColor: "text-primary",
    borderColor: "border-primary/20",
  },
  {
    icon: Waves,
    title: "Ocean Protection",
    description:
      "Our oceans produce over half the world's oxygen and absorb 25% of CO₂ emissions, yet face plastic pollution, warming, and acidification.",
    color: "from-blue-500/20 to-cyan-500/10",
    iconColor: "text-blue-500",
    borderColor: "border-blue-500/20",
  },
  {
    icon: Shield,
    title: "Wildlife Protection",
    description:
      "Poaching, habitat loss, and human-wildlife conflict push iconic species to the brink. Protecting them means protecting entire ecosystems.",
    color: "from-violet-500/20 to-purple-500/10",
    iconColor: "text-violet-500",
    borderColor: "border-violet-500/20",
  },
];

export default function ConservationSection() {
  const [, setLocation] = useLocation();
  return (
    <section id="conservation" className="py-24 bg-muted/30 dark:bg-muted/10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Conservation Matters
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            The natural world is under pressure. Understanding these crises is the first step toward protecting what remains.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group relative rounded-2xl border ${card.borderColor} bg-card overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
                data-testid={`card-conservation-${i}`}
              >
                {/* Gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-60 group-hover:opacity-80 transition-opacity`} />

                <div className="relative z-10 p-7 flex flex-col gap-4 h-full">
                  <div className={`w-12 h-12 rounded-xl bg-background/80 backdrop-blur-sm flex items-center justify-center ${card.iconColor} shadow-sm`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{card.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{card.description}</p>
                  </div>
                  <div className="mt-auto pt-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="px-0 text-primary hover:text-primary/80 hover:bg-transparent font-semibold text-sm gap-1 group/btn"
                      onClick={() => setLocation(`/conservation/${card.id}`)}
                      data-testid={`button-readmore-${card.title.toLowerCase().replace(/\s/g, "-")}`}
                    >
                      Read More
                      <span className="inline-block transition-transform group-hover/btn:translate-x-1">→</span>
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

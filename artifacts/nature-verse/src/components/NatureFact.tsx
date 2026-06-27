import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";

const facts = [
  {
    text: "Honey never spoils. Archaeologists have discovered edible honey inside ancient Egyptian tombs over 3,000 years old.",
    source: "Archaeology & Entomology",
  },
  {
    text: "A single oak tree can support over 500 different species of insects, birds, and mammals throughout its lifetime.",
    source: "Forest Ecology",
  },
  {
    text: "Octopuses have three hearts, blue blood, and nine brains — one central brain and one in each of their eight arms.",
    source: "Marine Biology",
  },
  {
    text: "Trees in a forest communicate and share nutrients through an underground fungal network sometimes called the 'Wood Wide Web'.",
    source: "Mycology & Botany",
  },
  {
    text: "The blue whale's heartbeat is so powerful it can be detected from over 2 miles away — and it beats just 5–6 times per minute.",
    source: "Marine Mammalogy",
  },
  {
    text: "Some tardigrades (water bears) can survive in the vacuum of space, extreme radiation, and temperatures from -273°C to 150°C.",
    source: "Astrobiology",
  },
];

export default function NatureFact() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % facts.length);
  const fact = facts[index];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Daily Nature Fact
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            The natural world is stranger and more wondrous than anything we could invent.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden border border-border shadow-xl bg-card">
            {/* Decorative top gradient */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[hsl(var(--primary))] via-[hsl(var(--secondary))] to-[hsl(var(--accent))]" />

            <div className="p-10 md:p-14">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm font-semibold uppercase tracking-widest text-primary">
                  Did You Know?
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                >
                  <blockquote className="text-2xl md:text-3xl font-semibold text-foreground leading-snug mb-6">
                    "{fact.text}"
                  </blockquote>
                  <p className="text-muted-foreground text-sm font-medium">
                    — {fact.source}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-10 flex items-center justify-between">
                <div className="flex gap-2">
                  {facts.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setIndex(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === index ? "bg-primary w-6" : "bg-muted w-1.5"
                      }`}
                      data-testid={`dot-fact-${i}`}
                    />
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={next}
                  className="rounded-full gap-2 border-primary/30 text-primary hover:bg-primary/10 hover:border-primary"
                  data-testid="button-next-fact"
                >
                  <RefreshCw className="w-4 h-4" />
                  Next Fact
                </Button>
              </div>
            </div>

            {/* Decorative botanical accent */}
            <div className="absolute top-6 right-6 opacity-5 dark:opacity-[0.03] pointer-events-none select-none text-[10rem] leading-none">
              🍃
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

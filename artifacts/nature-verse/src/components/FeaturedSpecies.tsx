import { useRef } from "react";
import { useLocation } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const species = [
  {
    id: "bengal-tiger",
    name: "Bengal Tiger",
    scientific: "Panthera tigris tigris",
    image: "/images/tiger.jpg",
    habitat: "Tropical Forests",
    status: "Endangered",
    statusColor: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200",
    desc: "The largest wild cat species, known for their power and strength. A keystone species crucial for ecosystem health."
  },
  {
    id: "blue-whale",
    name: "Blue Whale",
    scientific: "Balaenoptera musculus",
    image: "/images/blue-whale.jpg",
    habitat: "Oceans",
    status: "Endangered",
    statusColor: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200",
    desc: "The largest animal known to have ever existed. Their tongues can weigh as much as an elephant."
  },
  {
    id: "monarch-butterfly",
    name: "Monarch Butterfly",
    scientific: "Danaus plexippus",
    image: "/images/monarch.jpg",
    habitat: "Varied",
    status: "Vulnerable",
    statusColor: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 border-orange-200",
    desc: "Known for their incredible mass migration, travelling thousands of miles to wintering grounds."
  },
  {
    id: "giant-sequoia",
    name: "Giant Sequoia",
    scientific: "Sequoiadendron giganteum",
    image: "/images/sequoia.jpg",
    habitat: "Montane Forests",
    status: "Endangered",
    statusColor: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200",
    desc: "The most massive trees on Earth. Some living specimens are over 3,000 years old."
  },
  {
    id: "snow-leopard",
    name: "Snow Leopard",
    scientific: "Panthera uncia",
    image: "/images/snow-leopard.jpg",
    habitat: "Alpine",
    status: "Vulnerable",
    statusColor: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 border-orange-200",
    desc: "Elusive cats known as 'ghosts of the mountains' with incredibly thick fur adapted for extreme cold."
  }
];

export default function FeaturedSpecies() {
  const [, setLocation] = useLocation();
  const containerRef = useRef(null);

  return (
    <section className="py-24 bg-muted/30 overflow-hidden" ref={containerRef}>
      <div className="container mx-auto px-6 md:px-12 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Featured Species</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Discover the most fascinating organisms sharing our planet. Their survival is intertwined with our own.
          </p>
        </div>
        <Button variant="outline" className="rounded-full shrink-0" onClick={() => setLocation("/encyclopedia")}>
          View All Species
        </Button>
      </div>

      <div className="flex gap-6 px-6 md:px-12 overflow-x-auto pb-12 snap-x snap-mandatory hide-scrollbar" style={{ scrollbarWidth: 'none' }}>
        {species.map((item, index) => (
          <motion.div 
            key={item.name}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="shrink-0 w-[85vw] md:w-[400px] snap-center bg-card rounded-3xl border border-border overflow-hidden shadow-sm hover:shadow-xl transition-shadow group flex flex-col"
          >
            <div className="relative h-64 overflow-hidden">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute top-4 left-4 z-20 flex gap-2">
                <Badge variant="secondary" className="bg-white/90 text-black hover:bg-white backdrop-blur-sm border-none">
                  {item.habitat}
                </Badge>
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <div className="mb-2">
                <p className="text-sm font-serif italic text-muted-foreground">{item.scientific}</p>
                <h3 className="text-2xl font-bold text-card-foreground">{item.name}</h3>
              </div>
              
              <div className="mb-4">
                <Badge variant="outline" className={`${item.statusColor}`}>
                  {item.status}
                </Badge>
              </div>
              
              <p className="text-muted-foreground mb-6 line-clamp-3">
                {item.desc}
              </p>
              
              <div className="mt-auto pt-4 border-t border-border">
                <Button
                  variant="ghost"
                  className="w-full justify-between group/btn text-primary hover:text-primary hover:bg-primary/5"
                  onClick={() => setLocation(`/species/${item.id}`)}
                >
                  Learn More
                  <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover/btn:bg-primary group-hover/btn:text-primary-foreground transition-colors">
                    →
                  </span>
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

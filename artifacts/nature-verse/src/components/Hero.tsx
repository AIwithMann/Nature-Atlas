import { motion, useScroll, useTransform } from "framer-motion";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { openNoupeChat } from "@/lib/chat";

export default function Hero() {
  const [, setLocation] = useLocation();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-black flex items-center justify-center">
      {/* Parallax Background */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y, opacity }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-background z-10" />
        <img 
          src="/images/hero.jpg" 
          alt="Misty forest" 
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Floating Particles (CSS handled via standard mapping) */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-primary rounded-full opacity-20 blur-[1px]"
            initial={{ 
              x: Math.random() * 100 + "vw", 
              y: Math.random() * 100 + "vh",
              scale: Math.random() * 0.5 + 0.5
            }}
            animate={{ 
              y: [null, "-10vh"],
              x: [null, Math.random() > 0.5 ? "+5vw" : "-5vw"]
            }}
            transition={{ 
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <div className="container relative z-20 mx-auto px-6 md:px-12 pt-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            AI-Powered Discovery
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6 drop-shadow-lg">
            Explore Nature <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-sage-300 to-sage-500" style={{ backgroundImage: "linear-gradient(to right, hsl(var(--primary)), hsl(var(--secondary)))" }}>
              with AI
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/80 mb-10 drop-shadow-md">
            Discover thousands of plants, animals, ecosystems, and natural wonders through an intelligent, beautifully crafted encyclopedia.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="rounded-full text-base px-8 h-14 bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={() => setLocation("/encyclopedia")}>
              Explore Encyclopedia
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full text-base px-8 h-14 bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-md"
              onClick={openNoupeChat}>
              Ask Nature AI
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

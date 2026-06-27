import { useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Bot, Leaf, MessageCircle, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { openNoupeChat } from "@/lib/chat";

const capabilities = [
  { icon: "🦁", label: "Wildlife & Animals", desc: "From apex predators to micro-organisms" },
  { icon: "🌿", label: "Plants & Fungi", desc: "Forests, medicinal herbs, ancient trees" },
  { icon: "🌊", label: "Ecosystems", desc: "Oceans, rainforests, deserts & more" },
  { icon: "♻️", label: "Conservation", desc: "Threats, solutions, and how you can help" },
];

export default function AIAssistantPage() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      openNoupeChat();
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 pt-24 pb-12">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Button
              variant="ghost"
              className="mb-8 gap-2 text-muted-foreground hover:text-foreground"
              onClick={() => setLocation("/")}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>

            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 mb-6">
                <Bot className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                NatureVerse AI Assistant
              </h1>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                Your intelligent guide to the natural world. Ask anything — the chat assistant is ready for you.
              </p>
            </div>

            {/* Chat card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="rounded-3xl border border-border bg-card overflow-hidden shadow-xl mb-10"
            >
              {/* Header bar */}
              <div className="flex items-center gap-3 px-6 py-5 bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(153,50%,22%)]">
                <div className="p-2 rounded-full bg-white/20">
                  <Leaf className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">NatureVerse AI</h3>
                  <p className="text-white/70 text-xs">Your intelligent nature guide</p>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white/70 text-xs">Online</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  The AI chat is opening for you
                </h2>
                <p className="text-muted-foreground text-sm mb-6 max-w-md mx-auto">
                  Look for the chat bubble in the bottom-right corner of your screen. If it didn't open automatically, click the button below.
                </p>
                <Button
                  className="rounded-full gap-2 px-8 h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
                  onClick={openNoupeChat}
                >
                  <Zap className="w-4 h-4" />
                  Open AI Chat
                </Button>
              </div>
            </motion.div>

            {/* Capabilities grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {capabilities.map((cap, i) => (
                <motion.button
                  key={cap.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  onClick={openNoupeChat}
                  className="rounded-2xl border border-border bg-card p-4 text-left hover:border-primary hover:shadow-md transition-all duration-200 group cursor-pointer"
                >
                  <span className="text-2xl mb-3 block">{cap.icon}</span>
                  <p className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                    {cap.label}
                  </p>
                  <p className="text-muted-foreground text-xs mt-1">{cap.desc}</p>
                </motion.button>
              ))}
            </div>

            <p className="text-xs text-muted-foreground text-center">
              <Sparkles className="w-3 h-3 inline mr-1" />
              AI responses are for educational purposes. Always verify with scientific sources.
            </p>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

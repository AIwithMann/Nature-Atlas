import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Send, Bot, Leaf, Sparkles, User, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Message {
  role: "user" | "assistant";
  text: string;
}

const prompts = [
  "Why are mangrove forests important?",
  "Tell me about Asiatic lions",
  "Which plants are native to India?",
  "Why do leaves change color?",
  "Explain the food chain",
];

const mockResponses: Record<string, string> = {
  "Why are mangrove forests important?":
    "Mangrove forests are among the most productive ecosystems on Earth. They protect coastlines from erosion and storm surges, serve as nurseries for 75% of tropical commercial fish species, sequester up to 5 times more carbon than terrestrial forests, and filter pollutants from water. They also support incredibly rich biodiversity, from mudskippers to Bengal tigers.",
  "Tell me about Asiatic lions":
    "Asiatic lions (Panthera leo persica) are slightly smaller than their African cousins and have a distinctive fold of skin on their belly. Today, they survive only in Gujarat's Gir Forest, India — the last wild population of about 674 individuals. Unlike African lions, male Asiatic lions rarely live in large prides.",
  "Which plants are native to India?":
    "India is incredibly biodiverse! Some iconic native plants include: the Banyan tree (national tree), Lotus (national flower), Neem (Azadirachta indica), Tulsi (Holy Basil), Ashoka tree, and medicinal treasures like Brahmi and Amla. The Western Ghats alone contain over 4,000 endemic plant species.",
  "Why do leaves change color?":
    "During autumn, decreasing daylight and cooler temperatures signal trees to stop producing chlorophyll — the green pigment essential for photosynthesis. As chlorophyll breaks down, other pigments become visible: carotenoids create yellows and oranges, while anthocyanins (produced in response to bright light and cold) create brilliant reds and purples.",
  "Explain the food chain":
    "A food chain describes who eats whom in an ecosystem. It starts with producers (plants using photosynthesis), followed by primary consumers (herbivores), secondary consumers (carnivores that eat herbivores), and tertiary consumers (apex predators). Decomposers like fungi and bacteria break down dead matter, recycling nutrients back to producers. In reality, most ecosystems form complex food webs rather than simple chains.",
};

export default function AIAssistantPage() {
  const [, setLocation] = useLocation();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hello! I'm your NatureVerse AI guide. Ask me anything about the natural world — from ancient ecosystems to the tiniest organisms. I can answer questions about animals, plants, conservation, ecology, and more.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text }]);
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      const response =
        mockResponses[text] ||
        `That's a fascinating question about ${text.toLowerCase()}! NatureVerse AI is continuously learning. I can provide detailed answers about specific species, ecosystems, conservation efforts, and ecological concepts. Try asking about one of our suggested topics, or rephrase your question with a species or ecosystem name.`;
      setMessages((prev) => [...prev, { role: "assistant", text: response }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 pt-20 pb-4">
        <div className="container mx-auto px-4 md:px-12 h-[calc(100vh-5rem)]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="h-full flex flex-col max-w-4xl mx-auto"
          >
            <Button
              variant="ghost"
              className="mb-3 gap-2 text-muted-foreground hover:text-foreground self-start"
              onClick={() => setLocation("/")}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>

            {/* Chat Window */}
            <div className="flex-1 rounded-3xl border border-border bg-card overflow-hidden shadow-xl flex flex-col">
              {/* Header */}
              <div className="flex items-center gap-3 px-6 py-4 border-b border-border bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(153,50%,22%)] shrink-0">
                <div className="p-2 rounded-full bg-white/20">
                  <Leaf className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-base">NatureVerse AI</h3>
                  <p className="text-white/70 text-xs">Your intelligent nature guide</p>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white/70 text-xs">Online</span>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        msg.role === "assistant"
                          ? "bg-primary/15"
                          : "bg-muted"
                      }`}
                    >
                      {msg.role === "assistant" ? (
                        <Bot className="w-4 h-4 text-primary" />
                      ) : (
                        <User className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                    <div
                      className={`rounded-2xl px-4 py-3 max-w-[85%] ${
                        msg.role === "assistant"
                          ? "bg-muted rounded-tl-sm text-foreground"
                          : "bg-primary rounded-tr-sm text-primary-foreground"
                      }`}
                    >
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-primary" />
                    </div>
                    <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-3">
                      <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Suggested Prompts */}
              {messages.length <= 2 && (
                <div className="px-4 md:px-6 pb-2 flex flex-wrap gap-2">
                  {prompts.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => handleSend(prompt)}
                      className="text-xs px-3 py-2 rounded-full border border-border bg-muted text-muted-foreground hover:border-primary hover:text-primary transition-all duration-200 hover:scale-105"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <div className="px-4 pb-4 md:px-6 md:pb-6 shrink-0">
                <div className="flex items-center gap-3 bg-muted rounded-2xl px-4 py-3 border border-border focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend(input)}
                    placeholder="Ask anything about nature..."
                    className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground text-sm focus:outline-none"
                  />
                  <Button
                    size="icon"
                    className="rounded-full w-9 h-9 flex-shrink-0 bg-primary hover:bg-primary/90"
                    onClick={() => handleSend(input)}
                    disabled={!input.trim() || isTyping}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2 text-center">
                  <Sparkles className="w-3 h-3 inline mr-1" />
                  AI responses are for educational purposes. Always verify with scientific sources.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

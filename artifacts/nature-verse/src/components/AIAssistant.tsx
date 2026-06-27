import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Send, Bot, Leaf, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const prompts = [
  "Why are mangrove forests important?",
  "Tell me about Asiatic lions",
  "Which plants are native to India?",
  "Why do leaves change color?",
  "Explain the food chain",
];

const mockMessages = [
  {
    role: "assistant",
    text: "Hello! I'm your NatureVerse AI guide. Ask me anything about the natural world — from the tiniest fungi to the largest ecosystems.",
  },
];

export default function AIAssistant() {
  const [, setLocation] = useLocation();
  const [input, setInput] = useState("");
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);

  const handlePromptClick = (prompt: string) => {
    setSelectedPrompt(prompt);
    setInput(prompt);
  };

  return (
    <section id="ai" className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            <Bot className="w-4 h-4" />
            AI-Powered
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Ask Nature AI
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Powered by advanced AI, your personal guide to the natural world. Ask anything — from ancient ecosystems to the smallest organism.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-3xl mx-auto"
        >
          {/* Chat Window */}
          <div className="rounded-3xl border border-border bg-card overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="flex items-center gap-3 px-6 py-5 border-b border-border bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(153,50%,22%)]">
              <div className="p-2 rounded-full bg-white/20">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg">NatureVerse AI</h3>
                <p className="text-white/70 text-xs">Your intelligent nature guide</p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-white/70 text-xs">Online</span>
              </div>
            </div>

            {/* Messages */}
            <div className="p-6 min-h-[200px] space-y-4">
              {mockMessages.map((msg, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot className="w-4 h-4 text-primary" />
                  </div>
                  <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%]">
                    <p className="text-foreground text-sm leading-relaxed">{msg.text}</p>
                  </div>
                </div>
              ))}

              {selectedPrompt && (
                <div className="flex justify-end">
                  <div className="bg-primary rounded-2xl rounded-tr-sm px-4 py-3 max-w-[85%]">
                    <p className="text-primary-foreground text-sm">{selectedPrompt}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Suggested Prompts */}
            <div className="px-6 pb-4 flex flex-wrap gap-2">
              {prompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handlePromptClick(prompt)}
                  className={`text-xs px-3 py-2 rounded-full border transition-all duration-200 hover:scale-105 ${
                    selectedPrompt === prompt
                      ? "bg-primary border-primary text-primary-foreground"
                      : "bg-muted border-border text-muted-foreground hover:border-primary hover:text-primary"
                  }`}
                  data-testid={`prompt-${prompt.slice(0, 10).replace(/\s/g, "-").toLowerCase()}`}
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Area */}
            <div className="px-4 pb-4">
              <div className="flex items-center gap-3 bg-muted rounded-2xl px-4 py-3 border border-border focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything about nature..."
                  className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground text-sm focus:outline-none"
                  data-testid="input-ai-query"
                />
                <Button
                  size="icon"
                  className="rounded-full w-9 h-9 flex-shrink-0 bg-primary hover:bg-primary/90"
                  data-testid="button-send-ai"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                AI responses are for educational purposes. Always verify with scientific sources.
              </p>
            </div>
          </div>

          {/* CTA below chat */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-8 text-center"
          >
            <Button
              variant="outline"
              className="rounded-full gap-2 px-6 h-12 border-primary text-primary hover:bg-primary/10"
              onClick={() => setLocation("/ai-assistant")}
            >
              Try Full AI Experience
              <ChevronRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

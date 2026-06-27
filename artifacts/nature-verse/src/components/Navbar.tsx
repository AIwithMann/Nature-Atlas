import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Moon, Sun, Search, Menu, X, Leaf } from "lucide-react";
import { useDarkMode } from "@/hooks/useDarkMode";
import { Button } from "@/components/ui/button";
import { openNoupeChat } from "@/lib/chat";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDark, toggle } = useDarkMode();
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Animals", href: "/category/animals" },
    { label: "Plants", href: "/category/plants" },
    { label: "Ecosystems", href: "/category/ecosystems" },
    { label: "Conservation", href: "#conservation" },
    { label: "AI Assistant", href: "#ai-chat" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-border py-3 shadow-sm"
          : "bg-transparent border-transparent py-5 text-white"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Leaf className={`h-8 w-8 ${isScrolled ? "text-primary" : "text-white group-hover:text-primary-foreground"} transition-colors`} />
          <span className={`text-xl font-bold tracking-tight ${isScrolled ? "text-foreground" : "text-white"}`}>
            NatureVerse AI
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => {
                  if (link.href === "#ai-chat") {
                    openNoupeChat();
                  } else if (link.href.startsWith("/")) {
                    setLocation(link.href);
                  } else if (link.href.startsWith("#")) {
                    if (window.location.pathname === "/") {
                      const el = document.querySelector(link.href);
                      el?.scrollIntoView({ behavior: "smooth" });
                    } else {
                      setLocation("/" + link.href);
                    }
                  }
                }}
                className={`text-sm font-medium hover:text-primary transition-colors cursor-pointer bg-transparent border-none p-0 ${
                  isScrolled ? "text-muted-foreground" : "text-white/90 hover:text-white"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setLocation("/encyclopedia")}
              className={`p-2 rounded-full hover:bg-black/10 transition-colors ${isScrolled ? "text-foreground" : "text-white"}`}>
              <Search className="h-5 w-5" />
            </button>
            <button 
              onClick={toggle}
              className={`p-2 rounded-full hover:bg-black/10 transition-colors ${isScrolled ? "text-foreground" : "text-white"}`}
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button 
            onClick={toggle}
            className={`p-2 ${isScrolled ? "text-foreground" : "text-white"}`}
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`p-2 ${isScrolled ? "text-foreground" : "text-white"}`}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-background border-b border-border shadow-lg p-6 flex flex-col gap-4 md:hidden">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (link.href === "#ai-chat") {
                  openNoupeChat();
                } else if (link.href.startsWith("/")) {
                  setLocation(link.href);
                } else if (link.href.startsWith("#")) {
                  if (window.location.pathname === "/") {
                    const el = document.querySelector(link.href);
                    el?.scrollIntoView({ behavior: "smooth" });
                  } else {
                    setLocation("/" + link.href);
                  }
                }
              }}
              className="text-lg font-medium text-foreground py-2 border-b border-border/50 text-left bg-transparent border-none cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-4 flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full bg-muted pl-10 pr-4 py-2 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

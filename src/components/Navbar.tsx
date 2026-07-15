"use client";

import React, { useState, useEffect } from "react";
import { 
  Home, 
  Milestone, 
  Grid3X3, 
  CalendarDays, 
  Image, 
  Handshake, 
  Mail,
  Flame
} from "lucide-react";
import { cn } from "@/utils/cn";

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isHovered, setIsHovered] = useState(false);

  const navItems: NavItem[] = [
    { id: "home", label: "Home", icon: Home },
    { id: "timeline", label: "Timeline", icon: Milestone },
    { id: "departments", label: "Departments", icon: Grid3X3 },
    { id: "events", label: "Events", icon: CalendarDays },
    { id: "gallery", label: "Gallery", icon: Image },
    { id: "sponsors", label: "Sponsors", icon: Handshake },
    { id: "contact", label: "Contact", icon: Mail },
  ];

  // Scroll spy to automatically highlight the active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 p-6 pointer-events-none flex items-center justify-between font-mono">
      
      {/* 1. Rectangle Logo (Top Left) */}
      <div className="pointer-events-auto group relative flex items-center bg-black/90 border border-zinc-800 px-4 py-2.5 rounded-sm transition-all duration-300 hover:border-accent-neon hover:shadow-[0_0_10px_rgba(176,38,255,0.3)]">
        {/* Neon Tech Corner Bracket Accent */}
        <span className="absolute -top-[1px] -left-[1px] w-2 h-2 border-t border-l border-accent-neon opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span className="absolute -bottom-[1px] -right-[1px] w-2 h-2 border-b border-r border-accent-neon opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Logo Icon + Branding */}
        <div className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-white group-hover:text-accent-neon transition-colors duration-300" />
          <div className="flex flex-col">
            <span className="text-sm font-black tracking-widest text-white leading-none">
              NEXUS
            </span>
            <span className="text-[8px] tracking-[0.25em] text-zinc-500 font-sans font-bold leading-none mt-0.5">
              RACING
            </span>
          </div>
        </div>

        {/* Divider and racing telemetry details inside logo block */}
        <div className="h-6 w-[1px] bg-zinc-800 mx-3 group-hover:bg-accent-neon/30 transition-colors duration-300" />
        <div className="hidden sm:flex flex-col text-[8px] text-zinc-500 select-none">
          <span>SYS_ID // NX-650</span>
          <span>CURR // F_TEAM</span>
        </div>
      </div>

      {/* 2. Top Center Expanding Navbar */}
      <div className="absolute left-1/2 -translate-x-1/2 pointer-events-auto">
        <nav
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={cn(
            "flex items-center justify-between bg-black/95 border border-zinc-800 px-3 py-2 rounded-full shadow-[0_4px_30px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all duration-500 ease-out",
            isHovered ? "max-w-xl w-[520px] gap-2 px-4" : "max-w-[280px] w-[240px] gap-1"
          )}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={cn(
                  "relative flex items-center justify-center rounded-full p-2.5 transition-all duration-300 text-xs font-semibold focus:outline-none",
                  isActive 
                    ? "text-accent-neon shadow-[0_0_12px_rgba(176,38,255,0.4)] bg-[#100B16] border border-accent-neon/40" 
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900 border border-transparent"
                )}
              >
                {/* Always visible Icon */}
                <Icon className="w-4 h-4 shrink-0" />

                {/* Text Label that expands and fades in on hover */}
                <span
                  className={cn(
                    "overflow-hidden whitespace-nowrap transition-all duration-500 ease-out text-[10px] uppercase tracking-wider",
                    isHovered 
                      ? "max-w-[100px] opacity-100 ml-2" 
                      : "max-w-0 opacity-0 ml-0"
                  )}
                >
                  {item.label}
                </span>

                {/* Sub-glowing ring only on active element */}
                {isActive && (
                  <span className="absolute inset-0 rounded-full border border-accent-neon/20 animate-ping opacity-30 pointer-events-none" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Top Right Mini-Widget (To balance layout visually) */}
      <div className="hidden md:flex items-center bg-black/90 border border-zinc-800 px-3 py-2 rounded-sm text-[10px] text-zinc-500 select-none">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-neon animate-pulse mr-2" />
        CHASSIS MON // OK
      </div>
    </header>
  );
}
"use client";

import React, { useState } from "react";
import { EVENTS_DATA } from "@/data";
import { ChevronLeft, ChevronRight, Calendar, MapPin, Trophy, Target } from "lucide-react";

export default function Events() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? EVENTS_DATA.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === EVENTS_DATA.length - 1 ? 0 : prevIndex + 1
    );
  };

  const currentEvent = EVENTS_DATA[currentIndex];

  return (
    <section
      id="events"
      className="relative min-h-screen bg-[#050307] text-white flex items-center justify-center py-20 px-6 overflow-hidden"
    >
      {/* Background Cyber-Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b0e2b_1px,transparent_1px),linear-gradient(to_bottom,#1b0e2b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-10 pointer-events-none" />
      
      {/* Outer Layout Frame Container */}
      <div className="relative w-full max-w-6xl bg-[#100B16]/30 border border-zinc-800/80 rounded-sm overflow-hidden min-h-[600px] flex flex-col justify-between">
        
        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between bg-black px-6 py-3.5 border-b border-zinc-900 font-mono text-[10px] text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-neon animate-pulse" />
            <span>LOG_ID // REGISTRY_EVENT_0{currentIndex + 1}</span>
          </div>
          <span className="tracking-widest">INDEX_TRACKER [{currentIndex + 1}/{EVENTS_DATA.length}]</span>
        </div>

        {/* Master Content Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1">
          
          {/* ==========================================
              LEFT SIDE: LOG DESCRIPTION (Stark Editorial Style)
              ========================================== */}
          <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between font-mono space-y-8">
            
            {/* Top Section: Date Node & Large Title */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-zinc-600 font-bold text-xs">// YEAR_STAMP</span>
                <div className="bg-accent-neon/10 border border-accent-neon/30 text-accent-neon text-xs px-3 py-1 rounded-sm font-bold">
                  {currentEvent.date.split(",").pop()?.trim() || currentEvent.date}
                </div>
              </div>

              {/* Big Bold Event Header */}
              <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white leading-none">
                {currentEvent.title}
              </h3>
              
              {/* Star Dividers adapted from the reference image */}
              <div className="flex items-center gap-2 py-2">
                <span className="w-1.5 h-1.5 bg-accent-neon rotate-45" />
                <span className="w-1.5 h-1.5 bg-accent-neon rotate-45 opacity-60" />
                <span className="w-1.5 h-1.5 bg-accent-neon rotate-45 opacity-30" />
                <div className="h-[1px] bg-zinc-800 flex-1" />
              </div>
            </div>

            {/* Middle Section: Main Text Body */}
            <p className="font-sans text-sm text-zinc-400 leading-relaxed">
              {currentEvent.description}
            </p>

            {/* Bottom Section: Technical Telemetry Parameters */}
            <div className="space-y-3 pt-6 border-t border-zinc-900">
              <div className="flex items-center gap-3 text-xs">
                <MapPin className="w-4 h-4 text-accent-neon shrink-0" />
                <span className="text-zinc-300 uppercase">{currentEvent.location}</span>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <Calendar className="w-4 h-4 text-accent-neon shrink-0" />
                <span className="text-zinc-300 uppercase">{currentEvent.date}</span>
              </div>

              {/* Display Result if Completed, otherwise display Dynamic Target Flag */}
              {currentEvent.status === "COMPLETED" && currentEvent.result ? (
                <div className="flex items-center gap-3 text-xs bg-emerald-950/20 border border-emerald-500/30 p-2.5 rounded-sm text-emerald-400 font-bold">
                  <Trophy className="w-4 h-4 shrink-0" />
                  <span>{currentEvent.result.toUpperCase()}</span>
                </div>
              ) : (
                <div className="flex items-center gap-3 text-xs bg-accent-neon/5 border border-accent-neon/30 p-2.5 rounded-sm text-accent-neon font-bold">
                  <Target className="w-4 h-4 shrink-0 animate-pulse" />
                  <span>STAGE: READY_FOR_DEPLOYMENT</span>
                </div>
              )}
            </div>

          </div>

          {/* ==========================================
              RIGHT SIDE: THE EVENT VISUAL (Action Shot)
              ========================================== */}
          <div className="lg:col-span-7 relative min-h-[350px] lg:min-h-auto bg-black">
            {/* Grungy high-contrast image overlay from inspiration */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 lg:from-black/60 to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(#1f1433_1px,transparent_1px)] [background-size:16px_16px] opacity-25 z-10 pointer-events-none" />
            
            <img
              src={currentEvent.highlightImage}
              alt={currentEvent.title}
              className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-125 brightness-75 transition-all duration-700"
              onError={(e) => {
                // Fallback action banner if images are local mockups
                e.currentTarget.src = "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1200";
              }}
            />
          </div>

        </div>

        {/* ==========================================
            OUTER NAVIGATION SYSTEM
            ========================================== */}
        {/* Left Control Arrow */}
        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-[#050307]/80 hover:bg-accent-neon border border-zinc-800 hover:border-accent-neon text-zinc-400 hover:text-black flex items-center justify-center transition-all duration-300 hover:shadow-[0_0_15px_#B026FF]"
          aria-label="Previous event"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Right Control Arrow */}
        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-[#050307]/80 hover:bg-accent-neon border border-zinc-800 hover:border-accent-neon text-zinc-400 hover:text-black flex items-center justify-center transition-all duration-300 hover:shadow-[0_0_15px_#B026FF]"
          aria-label="Next event"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

      </div>
    </section>
  );
}
"use client";

import React, { useState, useRef } from "react";
import { CARS_DATA, CarTimelineItem } from "@/data";
import { X, Cpu, Trophy, Activity, ArrowUpRight } from "lucide-react";
import { cn } from "@/utils/cn";

export default function Timeline() {
  const [selectedCar, setSelectedCar] = useState<CarTimelineItem | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Sorting descending from current year (e.g. 2026 -> 2025 -> 2024)
  const sortedCars = [...CARS_DATA].sort((a, b) => Number(b.year) - Number(a.year));

  return (
    <section
      id="timeline"
      ref={containerRef}
      className="relative min-h-screen bg-[#050307] text-white py-32 px-6 overflow-hidden"
    >
      {/* Background Tech Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b0e2b_1px,transparent_1px),linear-gradient(to_bottom,#1b0e2b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-15 pointer-events-none" />

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-24 text-center font-mono">
        <span className="text-xs uppercase tracking-[0.3em] text-accent-neon font-semibold">
          // LEGACY & EVOLUTION
        </span>
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mt-3">
          CHASSIS TIMELINE
        </h2>
        <div className="w-16 h-1 bg-accent-neon mx-auto mt-4 shadow-[0_0_8px_#B026FF]" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        
        {/* Central Vertical Neon Tracker Line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent-muted/20 via-accent-neon/50 to-accent-muted/10 hidden md:block">
          {/* Animated pulse tracker */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-accent-neon rounded-full shadow-[0_0_15px_#B026FF] animate-pulse" />
        </div>

        {/* Timeline Items */}
        <div className="space-y-24 md:space-y-40 relative z-10">
          {sortedCars.map((car, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={car.id}
                className={cn(
                  "flex flex-col md:flex-row items-center justify-between w-full font-mono",
                  isEven ? "md:flex-row-reverse" : "md:flex-row"
                )}
              >
                {/* 1. Year Marker Column */}
                <div className="w-full md:w-1/2 flex justify-center relative md:px-12">
                  {/* Huge outline typography year */}
                  <div className="text-8xl md:text-[11rem] font-black tracking-tighter select-none leading-none opacity-20 text-transparent stroke-text group-hover:opacity-40 transition-opacity duration-500">
                    {car.year}
                  </div>
                  
                  {/* Central timeline node connector */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-4 border-[#050307] bg-accent-neon shadow-[0_0_10px_#B026FF] hidden md:block z-20" />
                </div>

                {/* 2. Car Card Column */}
                <div className="w-full md:w-1/2 md:px-12 mt-6 md:mt-0">
                  <div className="relative group bg-[#100B16]/30 border border-zinc-800/80 p-6 rounded-sm hover:border-accent-neon/60 transition-all duration-300 hover:shadow-[0_0_20px_rgba(176,38,255,0.15)]">
                    
                    {/* Tech corners inside card */}
                    <span className="absolute -top-[1px] -left-[1px] w-2 h-2 border-t border-l border-zinc-700 group-hover:border-accent-neon" />
                    <span className="absolute -bottom-[1px] -right-[1px] w-2 h-2 border-b border-r border-zinc-700 group-hover:border-accent-neon" />

                    {/* Image block */}
                    <div className="w-full aspect-[16/10] bg-black/60 overflow-hidden relative border border-zinc-900 rounded-sm mb-6">
                      <img
                        src={car.image}
                        alt={car.modelName}
                        className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.src = "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=600";
                          e.currentTarget.className = "w-full h-full object-cover opacity-40 grayscale";
                        }}
                      />
                      <div className="absolute top-3 left-3 bg-black/80 px-2.5 py-1 border border-accent-muted text-[10px] uppercase text-accent-neon">
                        {car.year} SPEC
                      </div>
                    </div>

                    {/* Meta info */}
                    <h3 className="text-2xl font-bold uppercase text-white tracking-tight">
                      {car.modelName}
                    </h3>
                    <p className="text-zinc-400 text-xs leading-relaxed mt-2.5 font-sans">
                      {car.description}
                    </p>

                    {/* Dynamic micro-specs showcase */}
                    <div className="grid grid-cols-2 gap-3 border-t border-zinc-900 pt-4 mt-5 text-[10px] text-zinc-500">
                      {car.specs.slice(0, 2).map((spec) => (
                        <div key={spec.label}>
                          <span className="uppercase text-zinc-600 block">{spec.label}</span>
                          <span className="font-bold text-white text-xs">{spec.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Call to action trigger */}
                    <button
                      onClick={() => setSelectedCar(car)}
                      className="mt-6 w-full flex items-center justify-center gap-2 bg-[#100B16] border border-accent-muted/40 text-accent-neon hover:text-white hover:border-accent-neon py-2.5 rounded-sm text-xs font-bold transition-all duration-300"
                    >
                      EXPLORE TELEMETRY DATA
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* =======================================================
          3. MODAL: DETAILED WORKSHOP TERMINAL (EXCEL VIEW MORE)
          ======================================================= */}
      {selectedCar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/95 backdrop-blur-md transition-opacity duration-300">
          <div className="relative w-full max-w-5xl h-[90vh] md:h-auto md:max-h-[85vh] bg-[#0c0812] border border-accent-neon/40 rounded-sm flex flex-col overflow-hidden shadow-[0_0_50px_rgba(176,38,255,0.25)]">
            
            {/* Terminal Top Window Title Bar */}
            <div className="flex items-center justify-between bg-black px-6 py-3 border-b border-zinc-800">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                <span className="w-2 h-2 rounded-full bg-accent-neon animate-pulse" />
                <span>CHASSIS_CAD_VIEWER // {selectedCar.modelName}</span>
              </div>
              <button
                onClick={() => setSelectedCar(null)}
                className="text-zinc-500 hover:text-accent-neon p-1 transition-colors duration-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Content Engine */}
            <div className="overflow-y-auto p-6 md:p-10 flex-1 space-y-8 font-mono">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left Side Column: Blueprint and High-Res Photo Grid */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="w-full aspect-square bg-black border border-zinc-900 rounded-sm flex items-center justify-center relative p-6">
                    <div className="absolute inset-0 bg-[radial-gradient(#1f1433_1px,transparent_1px)] [background-size:12px_12px] opacity-40" />
                    <img
                      src={selectedCar.image}
                      alt={selectedCar.modelName}
                      className="w-full h-full object-contain relative z-10 filter drop-shadow-[0_0_12px_rgba(176,38,255,0.2)]"
                    />
                  </div>
                  
                  {/* Secondary Specs Widget Block */}
                  <div className="bg-black border border-zinc-900 p-4 rounded-sm flex items-center gap-3">
                    <Activity className="w-5 h-5 text-accent-neon shrink-0" />
                    <div className="text-[10px] text-zinc-500 leading-tight">
                      <div>SYS_VAL // CALIBRATED</div>
                      <div className="text-zinc-300">ACTIVE SHIFT MAP: R-2026.04</div>
                    </div>
                  </div>
                </div>

                {/* Right Side Column: Dynamic Diagnostics Specs and History */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <span className="text-[10px] tracking-widest text-accent-neon uppercase">
                      MODEL {selectedCar.year} // SYSTEM OVERVIEW
                    </span>
                    <h2 className="text-3xl md:text-4xl font-black text-white mt-1 uppercase leading-none">
                      {selectedCar.modelName}
                    </h2>
                  </div>

                  {/* Descriptions */}
                  <div className="space-y-3 font-sans text-sm text-zinc-400 leading-relaxed">
                    <p>{selectedCar.description}</p>
                    {selectedCar.extendedDescription && (
                      <p className="text-zinc-500">{selectedCar.extendedDescription}</p>
                    )}
                  </div>

                  {/* Telemetry Numeric Specs Table */}
                  <div className="space-y-2">
                    <div className="text-[10px] text-zinc-500 tracking-wider flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-accent-neon" />
                      PHYSICAL SPECS TERMINAL
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-black/60 border border-zinc-900 p-4 rounded-sm">
                      {selectedCar.specs.map((spec) => (
                        <div key={spec.label} className="border-r border-zinc-900/60 last:border-none pr-2">
                          <div className="text-[9px] text-zinc-500 uppercase">{spec.label}</div>
                          <div className="text-sm font-bold text-white mt-1">{spec.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Event & Track Participation Tracker */}
                  {selectedCar.participation && selectedCar.participation.length > 0 && (
                    <div className="space-y-3 pt-2">
                      <div className="text-[10px] text-zinc-500 tracking-wider flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-accent-neon" />
                        EVENT PARTICIPATION REGISTRY
                      </div>
                      <div className="space-y-2">
                        {selectedCar.participation.map((part, index) => (
                          <div
                            key={index}
                            className="flex justify-between items-center bg-black border-l-2 border-l-accent-neon border-y border-r border-zinc-900 px-4 py-2.5 text-xs"
                          >
                            <span className="text-white font-bold">{part.event}</span>
                            <span className="text-accent-glow font-medium">{part.achievement}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

              </div>
            </div>

          </div>
        </div>
      )}

      {/* Styled Stroke Text CSS helper Injection */}
      <style jsx global>{`
        .stroke-text {
          -webkit-text-stroke: 1.5px rgba(176, 38, 255, 0.4);
        }
      `}</style>
    </section>
  );
}
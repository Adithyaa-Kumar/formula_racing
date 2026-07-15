"use client";

import React, { useRef } from "react";
import { ArrowRight, Cpu, HardDrive, Zap } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  // Smooth entrance animation for when the page is revealed after the loader
  useGSAP(() => {
    gsap.fromTo(
      textRef.current,
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, duration: 1, ease: "power3.out", delay: 0.2 }
    );

    gsap.fromTo(
      frameRef.current,
      { opacity: 0, scale: 0.95, y: 30 },
      { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 0.4 }
    );
  }, { scope: containerRef });

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen bg-[#050307] text-white flex items-center justify-center px-6 md:px-12 xl:px-24 py-24 overflow-hidden"
    >
      {/* Underlying Tech Coordinate Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b0e2b_1px,transparent_1px),linear-gradient(to_bottom,#1b0e2b_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-25 pointer-events-none" />
      
      {/* Ambient Neon Purple Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-accent-neon/10 rounded-full blur-[120px] pointer-events-none animate-pulse duration-[6000ms]" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-glow/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Main Responsive Split Grid */}
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Editorial Typography & Pitch */}
        <div ref={textRef} className="lg:col-span-7 flex flex-col justify-center space-y-6">
          
          {/* Top Sub-header Pill */}
          <div className="flex items-center gap-2 text-xs tracking-[0.25em] text-accent-neon font-mono uppercase">
            <span className="w-2 h-2 rounded-full bg-accent-neon animate-ping" />
            PREMIUM MOTORSPORT ENGINEERING EXPERIENCE
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-black font-mono tracking-tighter leading-none text-white uppercase select-none">
            ENGINEERING <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-neon to-accent-glow drop-shadow-[0_0_20px_rgba(176,38,255,0.3)]">
              SPEED.
            </span>
          </h1>

          {/* Core Bold Statement Accent */}
          <div className="flex items-stretch gap-4">
            <div className="w-1 bg-accent-neon shadow-[0_0_10px_rgba(176,38,255,0.8)]" />
            <h3 className="text-xl md:text-2xl font-bold font-mono tracking-widest text-white/95 uppercase">
              BUILT FOR THE FUTURE OF MOTORSPORT
            </h3>
          </div>

          {/* Paragraph Details */}
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-sans max-w-xl">
            Global motorsport engineering organization pushing the boundaries of Formula Student innovation. 
            Advanced aerodynamics, precision suspension dynamics, and elite performance integration on the world stage.
          </p>

          {/* Action Button Row */}
          <div className="flex flex-wrap gap-4 pt-4 font-mono">
            {/* Primary Accent Button */}
            <button className="group relative flex items-center gap-3 bg-gradient-to-r from-accent-neon to-accent-glow text-white font-black text-sm uppercase px-8 py-4 rounded-sm transition-all duration-300 shadow-[0_0_15px_rgba(176,38,255,0.4)] hover:shadow-[0_0_25px_rgba(176,38,255,0.6)] hover:brightness-110">
              EXPLORE THE MACHINE
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>

            {/* Secondary Hollow Bracket Button */}
            <button className="relative group border border-dashed border-accent-muted/60 text-accent-neon hover:text-white hover:border-accent-neon font-bold text-sm uppercase px-8 py-4 rounded-sm transition-all duration-300 bg-transparent hover:bg-[#100B16]/40">
              {/* Bracket corner effect */}
              <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-accent-neon opacity-50 group-hover:opacity-100" />
              <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-accent-neon opacity-50 group-hover:opacity-100" />
              DISCOVER ENGINEERING
            </button>
          </div>

          {/* Lower Quick Analytics Widget */}
          <div className="grid grid-cols-3 gap-4 border-t border-zinc-900 pt-8 mt-4 max-w-lg text-xs font-mono">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-accent-neon" />
              <div>
                <div className="text-zinc-500 uppercase tracking-widest">OUTPUT</div>
                <div className="text-white font-bold">115 BHP</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-accent-neon" />
              <div>
                <div className="text-zinc-500 uppercase tracking-widest">ECU</div>
                <div className="text-white font-bold">MOTEC M130</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-accent-neon" />
              <div>
                <div className="text-zinc-500 uppercase tracking-widest">CHASSIS</div>
                <div className="text-white font-bold">CARBON MONOQ</div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: CAD Wireframe Telemetry Showcase Frame */}
        <div ref={frameRef} className="lg:col-span-5 relative w-full flex justify-center">
          
          {/* Telemetry Bracket Frame */}
          <div className="relative w-full max-w-md aspect-square bg-[#0c0812] border border-zinc-800 p-4 rounded-sm shadow-2xl">
            {/* Tech bracket accents */}
            <span className="absolute -top-[1px] -left-[1px] w-4 h-4 border-t-2 border-l-2 border-accent-neon" />
            <span className="absolute -bottom-[1px] -right-[1px] w-4 h-4 border-b-2 border-r-2 border-accent-neon" />
            
            {/* Status indicators */}
            <div className="absolute top-4 right-4 flex justify-between items-center w-[90%] pointer-events-none font-mono text-[9px]">
              <span className="text-accent-neon/80 tracking-widest uppercase animate-pulse">
                SYS_STATUS: OPTIMAL
              </span>
              <span className="text-zinc-500">
                FRAME_RATE: 120 FPS
              </span>
            </div>

            {/* Inner Graphic Container */}
            <div className="w-full h-full border border-zinc-900 bg-black overflow-hidden relative group flex items-center justify-center">
              
              {/* Telemetry coordinate details */}
              <div className="absolute bottom-4 left-4 text-[9px] font-mono text-zinc-500 leading-none">
                <div>LAT // 43.7347° N</div>
                <div>LON // 7.4206° E</div>
              </div>

              {/* Grid backdrop */}
              <div className="absolute inset-0 bg-[radial-gradient(#1f1433_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

              {/* Wireframe F1 Car Image Graphic (Use transparent background or mock-CAD graphic) */}
              {/* A drop-shadow filter is added here to convert any silhouette or photo outline into a clean purple glow */}
              <img
                src="/assets/cars/chassis-wireframe.png" // Put your transparent wireframe or 3D car render here
                alt="Formula Racing Car Wireframe CAD"
                className="w-[90%] h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-105 filter drop-shadow-[0_0_12px_rgba(176,38,255,0.4)]"
                onError={(e) => {
                  // Fallback if image asset is missing during initial configuration
                  e.currentTarget.src = "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=600";
                  e.currentTarget.className = "w-full h-full object-cover opacity-30 grayscale contrast-125";
                }}
              />

              {/* Bottom Right Graphic Corner Details */}
              <div className="absolute bottom-4 right-4 text-[9px] font-mono text-zinc-500 text-right">
                <div>RENDER_ID // 09x-A</div>
                <div className="text-accent-neon">98% OPTIMIZED</div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
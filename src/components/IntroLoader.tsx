"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface IntroLoaderProps {
  onComplete: () => void;
}

export default function IntroLoader({ onComplete }: IntroLoaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const needleRef = useRef<SVGCircleElement>(null);
  
  // State variables to hold telemetry numbers animated by GSAP
  const [speed, setSpeed] = useState(0);
  const [rpm, setRpm] = useState(0);
  const [throttle, setThrottle] = useState(0);
  const [gear, setGear] = useState("N");

  useGSAP(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        // Smoothly fade out the container before calling onComplete
        gsap.to(containerRef.current, {
          opacity: 0,
          scale: 1.15,
          duration: 0.5,
          ease: "power2.inOut",
          onComplete: onComplete,
        });
      },
    });

    // Dummy objects for GSAP to animate state values smoothly
    const telemetry = { speed: 0, rpm: 0, throttle: 0 };
    const gearSequence = ["N", "1", "2", "3", "4", "5", "6"];

    // 1. Animate Speedometer Needle (SVG strokeDashoffset)
    // Total stroke-dasharray is 283 (circumference of r=45). 
    // An offset of 283 is empty (0 RPM), and ~70 leaves the gauge filled (Max RPM).
    tl.to(needleRef.current, {
      strokeDashoffset: 70,
      duration: 2.0,
      ease: "power3.inOut",
    }, 0);

    // 2. Animate Speed numeric values (0 to 320 km/h)
    tl.to(telemetry, {
      speed: 320,
      duration: 2.0,
      ease: "power3.inOut",
      onUpdate: () => setSpeed(Math.floor(telemetry.speed)),
    }, 0);

    // 3. Animate RPM numeric values (0 to 10,200 RPM)
    tl.to(telemetry, {
      rpm: 10200,
      duration: 2.0,
      ease: "power3.inOut",
      onUpdate: () => setRpm(Math.floor(telemetry.rpm)),
    }, 0);

    // 4. Animate Car Throttle position Loading Bar (0% to 100%)
    tl.to(telemetry, {
      throttle: 100,
      duration: 1.8,
      ease: "power2.inOut",
      onUpdate: () => setThrottle(Math.floor(telemetry.throttle)),
    }, 0.1);

    // 5. Animate Gear Shifting telemetry step-by-step
    gearSequence.forEach((g, index) => {
      tl.to({}, {
        duration: 2.0 / gearSequence.length,
        onStart: () => setGear(g),
      }, index * (2.0 / gearSequence.length));
    });

  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#050307] p-8 font-mono select-none overflow-hidden"
    >
      {/* Background Tech Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1235_1px,transparent_1px),linear-gradient(to_bottom,#1f1235_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      {/* Top Telemetry Info Header */}
      <div className="w-full max-w-5xl flex justify-between text-xs text-accent-neon/50 uppercase tracking-widest relative z-10 pt-4">
        <div className="flex gap-6">
          <div>SYS STATUS: <span className="text-green-400 animate-pulse">LAUNCHING</span></div>
          <div>EST. LAP: <span className="text-white">01:14.28</span></div>
        </div>
        <div className="text-right">
          TELEMETRY CONNECTION: <span className="text-white">SECURE 100%</span>
        </div>
      </div>

      {/* Center Dial HUD (The Speedometer) */}
      <div className="relative flex items-center justify-center w-80 h-80 z-10">
        
        {/* Outer Tech Rings */}
        <div className="absolute inset-0 rounded-full border border-accent-muted/30 animate-[spin_20s_linear_infinite]" />
        <div className="absolute inset-4 rounded-full border border-dashed border-accent-neon/20 animate-[spin_10s_linear_infinite_reverse]" />

        {/* Speedometer Gauge Arc (SVG) */}
        <svg className="w-72 h-72 transform -rotate-[225deg]" viewBox="0 0 100 100">
          {/* Base Background Track */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#1a1126"
            strokeWidth="5"
            strokeDasharray="283"
            strokeDashoffset="70" // Keeps the gauge open at the bottom
            strokeLinecap="round"
          />
          {/* Dynamic Needle Arc */}
          <circle
            ref={needleRef}
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="url(#neonPurpleGrad)"
            strokeWidth="5"
            strokeDasharray="283"
            strokeDashoffset="283" // Starts fully depleted (0 RPM)
            strokeLinecap="round"
            className="drop-shadow-[0_0_8px_#B026FF]"
          />
          {/* Neon Gradient Definition */}
          <defs>
            <linearGradient id="neonPurpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4A1D75" />
              <stop offset="60%" stopColor="#B026FF" />
              <stop offset="100%" stopColor="#D946EF" />
            </linearGradient>
          </defs>
        </svg>

        {/* Inside Dial Text Overlay */}
        <div className="absolute flex flex-col items-center justify-center text-center">
          {/* Active Gear Display */}
          <div className="text-xs uppercase text-accent-neon/60 tracking-wider">GEAR</div>
          <div className="text-6xl font-black text-white leading-none drop-shadow-[0_0_15px_rgba(176,38,255,0.7)] my-1">
            {gear}
          </div>
          {/* Speed display */}
          <div className="text-2xl font-bold tracking-tight text-white/90">
            {speed} <span className="text-[10px] tracking-normal text-accent-neon/80 uppercase">KM/H</span>
          </div>
          {/* Real-time RPM */}
          <div className="text-[10px] text-zinc-500 tracking-wider mt-1">
            {rpm.toLocaleString()} RPM
          </div>
        </div>
      </div>

      {/* Bottom Loading Area (Car-related Throttle Position) */}
      <div className="w-full max-w-md flex flex-col gap-2 relative z-10 pb-8">
        <div className="flex justify-between text-[11px] text-zinc-400 uppercase tracking-widest">
          <span className="flex items-center gap-1.5 text-accent-neon">
            <span className="h-1.5 w-1.5 bg-accent-neon rounded-full animate-ping" />
            TPS / ACCELERATOR INPUT
          </span>
          <span>{throttle}%</span>
        </div>

        {/* Throttle Bar Wrapper */}
        <div className="h-3 w-full bg-[#150e1f] border border-accent-muted/40 rounded-sm p-[2px] relative overflow-hidden">
          {/* Segmented Loading Bar Mask Effect */}
          <div 
            className="h-full bg-gradient-to-r from-accent-muted via-accent-neon to-accent-glow rounded-sm transition-all duration-75 ease-out shadow-[0_0_10px_rgba(176,38,255,0.5)]"
            style={{ width: `${throttle}%` }}
          />
          {/* Segment Dividers overlays to make it look like an ECU dash meter */}
          <div className="absolute inset-0 flex justify-between px-1 pointer-events-none">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="w-[2px] h-full bg-[#050307]/60" />
            ))}
          </div>
        </div>

        {/* Racing aesthetic markers below the bar */}
        <div className="flex justify-between text-[8px] text-zinc-600 px-1 font-sans">
          <span>0% (IDLE)</span>
          <span>50% (CLUTCH POINT)</span>
          <span className="text-accent-glow animate-pulse font-mono">100% (LAUNCH)</span>
        </div>
      </div>
    </div>
  );
}
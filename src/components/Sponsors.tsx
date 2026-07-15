"use client";

import React from "react";
import { SPONSORS_DATA, Sponsor } from "@/data";
import { ShieldAlert, Globe } from "lucide-react";

export default function Sponsors() {
  // We duplicate the list to ensure there is always a seamless, non-breaking loop
  const duplicatedSponsors = [...SPONSORS_DATA, ...SPONSORS_DATA, ...SPONSORS_DATA, ...SPONSORS_DATA];

  // Helper mapping to render custom tag badge colors for sponsor tiers
  const getTierStyles = (tier: Sponsor["tier"]) => {
    switch (tier) {
      case "TITLE":
        return "border-accent-neon text-accent-neon bg-accent-neon/10";
      case "GOLD":
        return "border-yellow-500 text-yellow-500 bg-yellow-500/10";
      case "SILVER":
        return "border-zinc-400 text-zinc-400 bg-zinc-400/10";
      default:
        return "border-zinc-600 text-zinc-500 bg-zinc-800/20";
    }
  };

  return (
    <section 
      id="sponsors" 
      className="relative bg-[#050307] text-white py-24 border-t border-zinc-900 overflow-hidden"
    >
      {/* Visual background details */}
      <div className="absolute inset-0 bg-[radial-gradient(#1f1433_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-16 text-center font-mono px-6">
        <span className="text-xs uppercase tracking-[0.3em] text-accent-neon font-semibold">
          // POWERING OUR INNOVATION
        </span>
        <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mt-2">
          OFFICIAL SPONSORS
        </h2>
        <div className="w-12 h-1 bg-accent-neon mx-auto mt-3 shadow-[0_0_8px_#B026FF]" />
      </div>

      {/* Main Marquee Track Wrapper */}
      <div className="relative w-full flex items-center overflow-hidden">
        
        {/* Left & Right Smooth Vignette Shading Masks (Ensures seamless fade-in/fade-out at screen edges) */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-[#050307] via-[#050307]/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-[#050307] via-[#050307]/80 to-transparent z-10 pointer-events-none" />

        {/* Moving Flex Container */}
        <div className="flex w-max gap-6 animate-infinite-scroll-right hover:[animation-play-state:paused] transition-all duration-300">
          {duplicatedSponsors.map((sponsor, index) => (
            <div
              key={`${sponsor.id}-${index}`}
              className="group relative w-[280px] md:w-[320px] shrink-0 bg-[#100B16]/30 border border-zinc-800/80 p-6 rounded-sm hover:border-accent-neon/50 hover:shadow-[0_0_15px_rgba(176,38,255,0.1)] transition-all duration-300 font-mono"
            >
              {/* Corner Accent Tech ticks */}
              <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-zinc-700 group-hover:border-accent-neon" />
              <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-zinc-700 group-hover:border-accent-neon" />

              <div className="flex flex-col justify-between h-full space-y-4">
                
                {/* Upper block: Logo & Tier Badging */}
                <div className="flex items-start justify-between">
                  {/* Logo frame */}
                  <div className="w-24 h-12 bg-black border border-zinc-900 rounded-sm flex items-center justify-center p-2">
                    <img
                      src={sponsor.logoSrc}
                      alt={sponsor.name}
                      className="max-h-full max-w-full object-contain filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                      onError={(e) => {
                        // Fallback block if local vector files are not uploaded yet
                        e.currentTarget.style.display = "none";
                        const sib = e.currentTarget.nextSibling as HTMLSpanElement;
                        if (sib) sib.style.display = "block";
                      }}
                    />
                    <span className="hidden text-[11px] font-black text-zinc-600 group-hover:text-accent-neon transition-colors">
                      {sponsor.name.substring(0, 8).toUpperCase()}
                    </span>
                  </div>

                  {/* Tier Badge */}
                  <span className={`text-[8px] font-bold tracking-widest px-2 py-1 rounded-sm border uppercase ${getTierStyles(sponsor.tier)}`}>
                    {sponsor.tier}
                  </span>
                </div>

                {/* Middle details: Name & Info description */}
                <div>
                  <h4 className="text-sm font-bold text-white transition-colors group-hover:text-accent-neon">
                    {sponsor.name}
                  </h4>
                  <p className="text-[11px] font-sans text-zinc-400 mt-2 leading-relaxed">
                    Providing top-tier technical and engineering resources to elevate our vehicle diagnostics and chassis aerodynamics.
                  </p>
                </div>

                {/* Lower Action bar */}
                <div className="border-t border-zinc-900/60 pt-3 flex items-center justify-between text-[9px] text-zinc-500">
                  <span className="text-[8px] text-zinc-600">// REGISTRATION_ACTIVE</span>
                  {sponsor.websiteUrl ? (
                    <a
                      href={sponsor.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <Globe className="w-3 h-3 text-accent-neon" />
                      SYSTEM_LINK
                    </a>
                  ) : (
                    <div className="flex items-center gap-1 text-zinc-700">
                      <ShieldAlert className="w-3 h-3" />
                      INT_ACCESS_ONLY
                    </div>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
"use client";

import React, { useState } from "react";
import { 
  DEPARTMENTS_DATA, 
  TEAM_MEMBERS_DATA, 
  Department, 
  TeamMember 
} from "@/data";
import { X, ArrowRight, Linkedin, Mail, Instagram, Shield } from "lucide-react";
import { cn } from "@/utils/cn";

export default function Departments() {
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);

  // Filter team members based on the active department
  const getDeptMembers = (deptId: string): TeamMember[] => {
    return TEAM_MEMBERS_DATA.filter((member) => member.departmentId === deptId);
  };

  return (
    <section
      id="departments"
      className="relative min-h-screen bg-[#050307] text-white py-32 px-6 overflow-hidden"
    >
      {/* Structural Background Coordinate Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b0e2b_1px,transparent_1px),linear-gradient(to_bottom,#1b0e2b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-15 pointer-events-none" />

      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-20 text-center font-mono">
        <span className="text-xs uppercase tracking-[0.3em] text-accent-neon font-semibold">
          // TEAM DIVISIONS & OPERATIONS
        </span>
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mt-3">
          DEPARTMENTS
        </h2>
        <div className="w-16 h-1 bg-accent-neon mx-auto mt-4 shadow-[0_0_8px_#B026FF]" />
      </div>

      {/* Grid of Department Cards (Adapted from Inspiration Image 2) */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 font-mono relative z-10">
        {DEPARTMENTS_DATA.map((dept) => (
          <div
            key={dept.id}
            onClick={() => setSelectedDept(dept)}
            className="group relative cursor-pointer bg-[#100B16]/40 border border-zinc-800/80 p-6 flex flex-col justify-between h-[320px] rounded-sm transition-all duration-300 hover:border-accent-neon hover:shadow-[0_0_15px_rgba(176,38,255,0.15)]"
          >
            {/* Corner Tech Styling Accents */}
            <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-zinc-700 group-hover:border-accent-neon" />
            <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-zinc-700 group-hover:border-accent-neon" />

            {/* Icon & Metadata */}
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-sm bg-[#1a0f29] border border-accent-muted/40 flex items-center justify-center text-accent-neon shadow-[0_0_8px_rgba(176,38,255,0.2)]">
                {dept.icon}
              </div>
              <div>
                <span className="text-[9px] text-zinc-500 uppercase tracking-widest">DIV // {dept.id.substring(0, 4)}</span>
                <h3 className="text-lg font-bold text-white uppercase group-hover:text-accent-neon transition-colors duration-200">
                  {dept.title}
                </h3>
              </div>
              <p className="text-zinc-400 font-sans text-xs leading-relaxed line-clamp-4">
                {dept.description}
              </p>
            </div>

            {/* Bottom Panel Hover Arrow */}
            <div className="flex items-center justify-between border-t border-zinc-900 pt-4 mt-4 text-[10px]">
              <span className="text-zinc-500 group-hover:text-white transition-colors duration-200">VIEW DIVISION INSTANCE</span>
              <div className="w-7 h-7 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-400 group-hover:bg-accent-neon group-hover:text-white group-hover:border-accent-neon transition-all duration-300">
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* =======================================================
          TACTICAL OVERLAY / MODAL: THE OPERATIONS HUB
          ======================================================= */}
      {selectedDept && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md transition-opacity duration-300">
          <div className="relative w-full max-w-6xl h-[90vh] lg:h-[80vh] bg-[#0c0812] border border-accent-neon/30 rounded-sm flex flex-col overflow-hidden shadow-[0_0_40px_rgba(176,38,255,0.2)] font-mono">
            
            {/* Terminal Header Bar */}
            <div className="flex items-center justify-between bg-black px-6 py-4 border-b border-zinc-900">
              <div className="flex items-center gap-3 text-xs text-zinc-400">
                <Shield className="w-4 h-4 text-accent-neon animate-pulse" />
                <span>DEPT_OVERVIEW_PORTAL // {selectedDept.title.toUpperCase()}</span>
              </div>
              <button
                onClick={() => setSelectedDept(null)}
                className="text-zinc-500 hover:text-accent-neon transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Dual Column Splitting View */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              {/* LEFT SIDE: Mission, Focus Specs & Technical Graphics */}
              <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] text-accent-neon tracking-[0.2em] uppercase">DIVISION MISSION INVENTORY</span>
                    <h2 className="text-2xl md:text-3xl font-black text-white mt-1 uppercase leading-none">
                      {selectedDept.title}
                    </h2>
                  </div>

                  <p className="font-sans text-sm text-zinc-400 leading-relaxed">
                    {selectedDept.description}
                  </p>

                  {/* Focus Areas List */}
                  <div className="space-y-3">
                    <span className="text-[10px] text-zinc-500 tracking-wider block">CORE DIRECTIVE TAGS</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedDept.focusAreas.map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] bg-black border border-accent-muted/40 text-accent-neon px-3 py-1.5 rounded-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Sub Technical Wireframe/CAD Graphics */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-900">
                  <div className="aspect-[16/9] bg-black border border-zinc-900 rounded-sm p-3 relative overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b0e2b_1px,transparent_1px),linear-gradient(to_bottom,#1b0e2b_1px,transparent_1px)] bg-[size:10px_10px] opacity-10" />
                    <span className="text-[8px] text-zinc-500 absolute top-2 left-2">SIMULATION_CELL_A</span>
                    <div className="w-[80%] h-1 bg-accent-neon/30 animate-pulse rounded-full" />
                  </div>
                  <div className="aspect-[16/9] bg-black border border-zinc-900 rounded-sm p-3 relative overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 bg-[radial-gradient(#1f1433_1px,transparent_1px)] bg-[size:8px_8px] opacity-20" />
                    <span className="text-[8px] text-zinc-500 absolute top-2 left-2">CALIBRATION_GEOM_B</span>
                    <div className="w-2 h-2 rounded-full bg-accent-neon/60 shadow-[0_0_8px_#B026FF] animate-ping" />
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE: Meet our Experts Grid (Adapted from Inspiration Image 1) */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="text-[10px] text-accent-neon tracking-[0.2em] uppercase">ROSTER OVERVIEW</span>
                  <h3 className="text-xl font-bold text-white mt-1">MEET THE ENGINEERS</h3>
                </div>

                {/* Vertical scroll stack for member cards to guarantee fit inside modal context */}
                <div className="space-y-4 max-h-[50vh] lg:max-h-[55vh] overflow-y-auto pr-2">
                  {getDeptMembers(selectedDept.id).length > 0 ? (
                    getDeptMembers(selectedDept.id).map((member) => (
                      <div
                        key={member.id}
                        className="group flex flex-col sm:flex-row items-center gap-4 bg-black border border-zinc-900/80 p-4 rounded-sm hover:border-accent-neon/40 transition-all duration-300"
                      >
                        {/* Member Image block (Styled like Inspiration Image 1 with circular bounding or strong corners) */}
                        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#100B16] rounded-sm overflow-hidden shrink-0 border border-zinc-800 group-hover:border-accent-neon transition-colors duration-300 relative">
                          <img
                            src={member.image}
                            alt={member.name}
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                            onError={(e) => {
                              e.currentTarget.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300";
                            }}
                          />
                        </div>

                        {/* Member Content */}
                        <div className="flex-1 text-center sm:text-left space-y-1">
                          <div>
                            <h4 className="text-sm font-bold text-white group-hover:text-accent-neon transition-colors">
                              {member.name}
                            </h4>
                            <span className="text-[9px] text-accent-glow font-bold uppercase tracking-widest">
                              {member.role}
                            </span>
                          </div>
                          <p className="text-[11px] text-zinc-500 font-sans leading-relaxed">
                            Formulating performance calibrations and verifying structural components for optimal track execution.
                          </p>

                          {/* Dynamic Social Icons shortcuts inside member row */}
                          <div className="flex justify-center sm:justify-start gap-3 pt-2">
                            {member.socials.linkedin && (
                              <a
                                href={member.socials.linkedin}
                                target="_blank"
                                rel="noreferrer"
                                className="text-zinc-500 hover:text-accent-neon transition-colors"
                              >
                                <Linkedin className="w-3.5 h-3.5" />
                              </a>
                            )}
                            {member.socials.instagram && (
                              <a
                                href={member.socials.instagram}
                                target="_blank"
                                rel="noreferrer"
                                className="text-zinc-500 hover:text-accent-neon transition-colors"
                              >
                                <Instagram className="w-3.5 h-3.5" />
                              </a>
                            )}
                            {member.socials.email && (
                              <a
                                href={`mailto:${member.socials.email}`}
                                className="text-zinc-500 hover:text-accent-neon transition-colors"
                              >
                                <Mail className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 text-zinc-600 text-xs border border-dashed border-zinc-900">
                      NO DIRECT ACTIVE INSTANCES IN THIS CATEGORY REGISTRY
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
}
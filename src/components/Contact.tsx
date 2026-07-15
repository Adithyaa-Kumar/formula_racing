"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, ShieldAlert, CheckCircle2, Loader2, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "GEN_INQUIRY",
    message: "",
  });

  const [status, setStatus] = useState<"IDLE" | "SENDING" | "SUCCESS" | "ERROR">("IDLE");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("SENDING");

    // Constructing Mailto URL parameters
    const emailBody = `Sender Name: ${formState.name}%0D%0AEmail: ${formState.email}%0D%0A%0D%0AMessage:%0D%0A${formState.message}`;
    const mailtoUrl = `mailto:contact@nexusracing.com?subject=[${formState.subject}] from ${formState.name}&body=${emailBody}`;

    try {
      // Simulate standard terminal compile delay before opening client mail client
      await new Promise((resolve) => setTimeout(resolve, 1200));
      window.location.href = mailtoUrl;
      setStatus("SUCCESS");
      
      // Reset status back to idle after a brief window
      setTimeout(() => {
        setStatus("IDLE");
        setFormState({ name: "", email: "", subject: "GEN_INQUIRY", message: "" });
      }, 4000);
    } catch (err) {
      setStatus("ERROR");
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen bg-[#050307] text-white py-32 px-6 overflow-hidden"
    >
      {/* Structural Tech Grid Layer */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b0e2b_1px,transparent_1px),linear-gradient(to_bottom,#1b0e2b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-15 pointer-events-none" />

      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-20 text-center font-mono">
        <span className="text-xs uppercase tracking-[0.3em] text-accent-neon font-semibold">
          // ESTABLISH CONNECTION
        </span>
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mt-3">
          CONTACT HQ
        </h2>
        <div className="w-16 h-1 bg-accent-neon mx-auto mt-4 shadow-[0_0_8px_#B026FF]" />
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 font-mono relative z-10">
        
        {/* ==========================================
            LEFT SIDE: THE UPLINK TERMINAL (Gmail Form)
            ========================================== */}
        <div className="lg:col-span-7 bg-[#100B16]/30 border border-zinc-800/80 p-8 rounded-sm relative flex flex-col justify-between">
          {/* Corner Tech ticks */}
          <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-zinc-700" />
          <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-zinc-700" />

          <div className="space-y-6">
            <div>
              <span className="text-[10px] text-accent-neon tracking-widest uppercase">// SECURE FEED</span>
              <h3 className="text-xl font-bold uppercase mt-1">TRANSMIT PACKETS</h3>
              <p className="text-zinc-500 text-xs font-sans mt-2 leading-relaxed">
                Compose your payload parameter nodes below. Submitting will compile the packet data and route it straight to our secure mail queue.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Sender Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-zinc-500 uppercase">SENDER_NAME</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="E.g., Alex Durham"
                    className="w-full bg-black border border-zinc-800 focus:border-accent-neon text-white px-4 py-3 rounded-sm outline-none transition-all duration-200"
                  />
                </div>

                {/* Sender Email */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-zinc-500 uppercase">RETURN_EMAIL</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="E.g., alex@chassis.com"
                    className="w-full bg-black border border-zinc-800 focus:border-accent-neon text-white px-4 py-3 rounded-sm outline-none transition-all duration-200"
                  />
                </div>
              </div>

              {/* Subject Route Flag */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-zinc-500 uppercase">ROUTING_TAG</label>
                <div className="relative">
                  <select
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    className="w-full bg-black border border-zinc-800 focus:border-accent-neon text-white px-4 py-3 rounded-sm outline-none appearance-none cursor-pointer transition-all duration-200"
                  >
                    <option value="GEN_INQUIRY">GEN_INQUIRY // GENERAL QUESTIONS</option>
                    <option value="SPONSOR_DEAL">SPONSOR_DEAL // BUSINESS INQUIRIES</option>
                    <option value="RECRUIT_REQ">RECRUIT_REQ // RECRUITMENT & ADMISSION</option>
                    <option value="SYS_ALERT">SYS_ALERT // MEDIA & OTHER DISPATCHES</option>
                  </select>
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500 text-xs">▼</span>
                </div>
              </div>

              {/* Message Payload */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-zinc-500 uppercase">MESSAGE_BODY_PAYLOAD</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Type your transmission parameters here..."
                  className="w-full bg-black border border-zinc-800 focus:border-accent-neon text-white px-4 py-3 rounded-sm outline-none font-sans resize-none transition-all duration-200"
                />
              </div>

              {/* Status Notice Engine */}
              {status === "SUCCESS" && (
                <div className="bg-emerald-950/30 border border-emerald-500/40 text-emerald-400 p-3 flex items-center gap-3 text-xs rounded-sm">
                  <CheckCircle2 className="w-5 h-5 shrink-0 animate-bounce" />
                  <span>PACKET COMPILED! Opening system-level mail application to complete handshake.</span>
                </div>
              )}

              {status === "ERROR" && (
                <div className="bg-red-950/30 border border-red-500/40 text-red-400 p-3 flex items-center gap-3 text-xs rounded-sm">
                  <ShieldAlert className="w-5 h-5 shrink-0" />
                  <span>TRANSMISSION FAILED: Local compiler exception encountered. Please write directly.</span>
                </div>
              )}

              {/* Submit Trigger Action */}
              <button
                type="submit"
                disabled={status === "SENDING"}
                className="w-full bg-accent-neon text-black font-bold uppercase tracking-wider py-3.5 hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(176,38,255,0.4)] transition-all duration-300 rounded-sm flex items-center justify-center gap-2"
              >
                {status === "SENDING" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    COMPILING PACKETS...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    SEND TRANSMISSION
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* ==========================================
            RIGHT SIDE: HQ CONTROL CENTER (Information)
            ========================================== */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* 1. HQ Location Widget */}
          <div className="bg-black/60 border border-zinc-900 p-6 rounded-sm space-y-4">
            <span className="text-[10px] text-accent-neon tracking-widest uppercase">// PHYSICAL_COORDS</span>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#1a0f29] border border-accent-muted/40 text-accent-neon flex items-center justify-center rounded-sm shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white uppercase">Operations Workshop</h4>
                <p className="text-zinc-400 text-xs font-sans leading-relaxed">
                  Formula Student Workshop, block-C<br />
                  National Institute of Engineering Technology<br />
                  Mambakkam, Chennai, India
                </p>
              </div>
            </div>
          </div>

          {/* 2. Comms Pipeline Node */}
          <div className="bg-black/60 border border-zinc-900 p-6 rounded-sm space-y-4">
            <span className="text-[10px] text-accent-neon tracking-widest uppercase">// HOTLINE_PIPE</span>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#1a0f29] border border-accent-muted/40 text-accent-neon flex items-center justify-center rounded-sm shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white uppercase">Inquiry Support</h4>
                <p className="text-zinc-400 text-xs font-sans leading-relaxed">
                  Main Office: +91 94440 12345<br />
                  Media Comms: +91 98840 54321
                </p>
              </div>
            </div>
          </div>

          {/* 3. Social Media Framework (Fast Shortcuts) */}
          <div className="bg-[#100B16]/20 border border-zinc-800/60 p-6 rounded-sm space-y-4">
            <span className="text-[10px] text-zinc-500 tracking-widest uppercase">// DIRECT_LINK_NODES</span>
            
            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://linkedin.com/company/nexus-racing"
                target="_blank"
                rel="noreferrer"
                className="group flex justify-between items-center bg-black hover:border-accent-neon border border-zinc-900 p-3 rounded-sm text-xs transition-all duration-300"
              >
                <span className="text-zinc-400 group-hover:text-white transition-colors">LINKEDIN</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-accent-neon group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="https://instagram.com/nexus_racing"
                target="_blank"
                rel="noreferrer"
                className="group flex justify-between items-center bg-black hover:border-accent-neon border border-zinc-900 p-3 rounded-sm text-xs transition-all duration-300"
              >
                <span className="text-zinc-400 group-hover:text-white transition-colors">INSTAGRAM</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-accent-neon group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="https://youtube.com/nexus_racing"
                target="_blank"
                rel="noreferrer"
                className="group flex justify-between items-center bg-black hover:border-accent-neon border border-zinc-900 p-3 rounded-sm text-xs transition-all duration-300"
              >
                <span className="text-zinc-400 group-hover:text-white transition-colors">YOUTUBE</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-accent-neon group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="https://github.com/nexus-racing"
                target="_blank"
                rel="noreferrer"
                className="group flex justify-between items-center bg-black hover:border-accent-neon border border-zinc-900 p-3 rounded-sm text-xs transition-all duration-300"
              >
                <span className="text-zinc-400 group-hover:text-white transition-colors">GITHUB</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-accent-neon group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
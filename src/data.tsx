import React from "react";
import { 
  Cpu, 
  Wind, 
  Wrench, 
  Zap, 
  Layers, 
  Component, 
  Laptop, 
  ShieldCheck 
} from "lucide-react";

// ==========================================
// 1. TYPE DEFINITIONS (For Strict Type Safety)
// ==========================================

export interface CarTimelineItem {
  id: string;
  year: string;
  modelName: string;
  image: string;
  blueprintImage?: string;
  description: string;
  extendedDescription?: string; // Additional detailed paragraph
  participation?: {
    event: string;
    achievement: string;
  }[];
  specs: {
    label: string;
    value: string;
  }[];
}

export interface CarTimelineItem {
  id: string;
  year: string;
  modelName: string;
  image: string;
  blueprintImage?: string;
  description: string;
  specs: {
    label: string;
    value: string;
  }[];
}

export interface Department {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  focusAreas: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  departmentId: string; // Links to Department ID
  image: string;
  socials: {
    linkedin?: string;
    instagram?: string;
    email?: string;
  };
}

export interface RacingEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  result?: string;
  status: "UPCOMING" | "COMPLETED";
  description: string;
  highlightImage: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: "race" | "testing" | "manufacturing" | "team";
  caption?: string;
}

export interface Sponsor {
  id: string;
  name: string;
  logoSrc: string;
  tier: "TITLE" | "GOLD" | "SILVER" | "TECHNICAL";
  websiteUrl?: string;
}

// ==========================================
// 2. MASTER DATA EXPORTS
// ==========================================

// --- CARS TIMELINE DATA ---
export const CARS_DATA: CarTimelineItem[] = [
  {
    id: "nx-26",
    year: "2026",
    modelName: "NEXUS NX-26",
    image: "/assets/cars/nx26-hero.png",
    blueprintImage: "/assets/cars/nx26-cad.png",
    description: "Our current flagship model. Features an ultra-lightweight carbon fiber monocoque chassis coupled with a custom aerodynamic package generating 150kg of downforce at 80km/h.",
    specs: [
      { label: "0-100 KM/H", value: "2.8 SEC" },
      { label: "WEIGHT", value: "185 KG" },
      { label: "ENGINE", value: "690cc Custom Inline-4" },
      { label: "MAX POWER", value: "115 BHP" },
    ]
  },
  {
    id: "nx-25",
    year: "2025",
    modelName: "NEXUS NX-25",
    image: "/assets/cars/nx25-hero.png",
    description: "The vehicle that secured our first podium. Pioneered our initial 3D-printed titanium suspension nodes and an optimized custom engine map running on bio-fuel.",
    specs: [
      { label: "0-100 KM/H", value: "3.1 SEC" },
      { label: "WEIGHT", value: "192 KG" },
      { label: "ENGINE", value: "KTM 690 Single-Cylinder" },
      { label: "MAX POWER", value: "85 BHP" },
    ]
  },
  {
    id: "nx-24",
    year: "2024",
    modelName: "NEXUS NX-24",
    image: "/assets/cars/nx24-hero.png",
    description: "Built on a hybrid tubular spaceframe and carbon fiber body panel structure. Focused heavily on high torsional stiffness and mechanical grip package evolution.",
    specs: [
      { label: "0-100 KM/H", value: "3.5 SEC" },
      { label: "WEIGHT", value: "210 KG" },
      { label: "ENGINE", value: "Honda CBR600RR" },
      { label: "MAX POWER", value: "102 BHP" },
    ]
  }
];

// --- DEPARTMENTS DATA ---
export const DEPARTMENTS_DATA: Department[] = [
  {
    id: "aerodynamics",
    title: "Aerodynamics & Bodywork",
    icon: <Wind className="w-6 h-6 text-accent-neon" />,
    description: "Manipulating airflow to maximize downforce and minimize drag through computational fluid dynamics (CFD) simulations and wind tunnel testing.",
    focusAreas: ["Front & Rear Wings", "Underbody Diffuser", "Sidepods", "CFD Analysis"]
  },
  {
    id: "powertrain",
    title: "Powertrain & Electronics",
    icon: <Cpu className="w-6 h-6 text-accent-neon" />,
    description: "Unleashing mechanical power. Responsible for engine tuning, intake/exhaust system engineering, cooling, and custom ECU wiring configurations.",
    focusAreas: ["Engine Mapping", "Custom Exhaust", "Telemetry Hub", "Battery Design"]
  },
  {
    id: "chassis",
    title: "Chassis & Suspension",
    icon: <Layers className="w-6 h-6 text-accent-neon" />,
    description: "Crafting the core skeleton of the vehicle. Integrating the driver cell safety parameters with performance suspension geometry.",
    focusAreas: ["Carbon Monocoque", "Uprights & Hubs", "Damper Tuning", "Steering Systems"]
  },
  {
    id: "operations",
    title: "Operations & Media",
    icon: <ShieldCheck className="w-6 h-6 text-accent-neon" />,
    description: "The engine behind the racing team. Directing sponsor relations, logistics, financial planning, marketing, and media campaigns.",
    focusAreas: ["Sponsor Outreach", "Logistics Control", "Content Creation", "Finance Planning"]
  }
];

// --- TEAM MEMBERS DATA ---
export const TEAM_MEMBERS_DATA: TeamMember[] = [
  {
    id: "member-1",
    name: "Alex Durham",
    role: "Team Captain / Chassis Lead",
    departmentId: "chassis",
    image: "/assets/team/alex.png",
    socials: {
      linkedin: "https://linkedin.com/in/alex-durham",
      email: "captain@nexusracing.com"
    }
  },
  {
    id: "member-2",
    name: "Robby Robbs",
    role: "Lead Aerodynamicist",
    departmentId: "aerodynamics",
    image: "/assets/team/robby.png",
    socials: {
      linkedin: "https://linkedin.com/in/robby-robbs",
      instagram: "https://instagram.com/robby_aero"
    }
  },
  {
    id: "member-3",
    name: "Mas Tito",
    role: "Powertrain Engineer",
    departmentId: "powertrain",
    image: "/assets/team/tito.png",
    socials: {
      linkedin: "https://linkedin.com/in/mas-tito"
    }
  },
  {
    id: "member-4",
    name: "Alyah Smith",
    role: "Operations Director",
    departmentId: "operations",
    image: "/assets/team/alyah.png",
    socials: {
      linkedin: "https://linkedin.com/in/alyah-smith",
      email: "operations@nexusracing.com"
    }
  }
];

// --- EVENTS DATA ---
export const EVENTS_DATA: RacingEvent[] = [
  {
    id: "event-1",
    title: "Formula Student Germany",
    date: "August 12-18, 2026",
    location: "Hockenheimring, Germany",
    status: "UPCOMING",
    description: "The ultimate proving ground. Testing our limits against elite engineering teams from across the globe in both static and dynamic disciplines.",
    highlightImage: "/assets/events/hockenheim.png"
  },
  {
    id: "event-2",
    title: "Formula Bharat",
    date: "January 22-26, 2026",
    location: "Kari Motor Speedway, India",
    result: "Overall Rank: 2nd Place",
    status: "COMPLETED",
    description: "Swept the engineering design event and secured 2nd place in the endurance segment, demonstrating our vehicle's bulletproof reliability.",
    highlightImage: "/assets/events/bharat.png"
  }
];

// --- GALLERY DATA ---
// Ensure your gallery array has plenty of high-res images to pull from
export const GALLERY_DATA = [
  { id: "gal-1", src: "/assets/gallery/img1.jpg", alt: "Race Track Focus" },
  { id: "gal-2", src: "/assets/gallery/img2.jpg", alt: "Aero Testing" },
  { id: "gal-3", src: "/assets/gallery/img3.jpg", alt: "Monocoque Blueprint" },
  { id: "gal-4", src: "/assets/gallery/img4.jpg", alt: "Engine Dyno Run" },
  { id: "gal-5", src: "/assets/gallery/img5.jpg", alt: "Pitstop Practice" },
  { id: "gal-6", src: "/assets/gallery/img6.jpg", alt: "Driver Cockpit View" },
  { id: "gal-7", src: "/assets/gallery/img7.jpg", alt: "Suspension Assemblies" },
  { id: "gal-8", src: "/assets/gallery/img8.jpg", alt: "Spark Plug Precision" },
  { id: "gal-9", src: "/assets/gallery/img9.jpg", alt: "Wind Tunnel Simulation" },
  // Extra buffer pool for swapping:
  { id: "gal-10", src: "/assets/gallery/img10.jpg", alt: "Steering Wheel Assembly" },
  { id: "gal-11", src: "/assets/gallery/img11.jpg", alt: "Chassis Welding" },
  { id: "gal-12", src: "/assets/gallery/img12.jpg", alt: "Exhaust Heat Shield" },
  { id: "gal-13", src: "/assets/gallery/img13.jpg", alt: "Podium Celebration" },
  { id: "gal-14", src: "/assets/gallery/img14.jpg", alt: "Sunset Carbon Cure" },
  { id: "gal-15", src: "/assets/gallery/img15.jpg", alt: "Telemetry Analysis Log" },
];

// --- SPONSORS DATA ---
export const SPONSORS_DATA: Sponsor[] = [
  {
    id: "spon-1",
    name: "Apex Electronics",
    logoSrc: "/assets/sponsors/apex.png",
    tier: "TITLE",
    websiteUrl: "https://apex.com"
  },
  {
    id: "spon-2",
    name: "Titanium Tech",
    logoSrc: "/assets/sponsors/titanium.png",
    tier: "GOLD",
    websiteUrl: "https://titanium.com"
  },
  {
    id: "spon-3",
    name: "Vector Aero",
    logoSrc: "/assets/sponsors/vector.png",
    tier: "SILVER"
  },
  {
    id: "spon-4",
    name: "Motul Systems",
    logoSrc: "/assets/sponsors/motul.png",
    tier: "TECHNICAL"
  }
];
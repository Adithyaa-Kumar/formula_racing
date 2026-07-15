"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/utils/cn";

interface GalleryTileProps {
  initialImage: { id: string; src: string; alt: string };
  allImages: { id: string; src: string; alt: string }[];
  getActiveImageIds: () => string[];
  registerActiveImage: (slotIndex: number, imageId: string) => void;
  slotIndex: number;
  className?: string;
}

export default function GalleryTile({
  initialImage,
  allImages,
  getActiveImageIds,
  registerActiveImage,
  slotIndex,
  className,
}: GalleryTileProps) {
  const [currentImg, setCurrentImg] = useState(initialImage);
  const [fadeState, setFadeState] = useState<"in" | "out">("in");

  useEffect(() => {
    // Generate a random delay between 3500ms and 6500ms so they update out of sync
    const randomInterval = 3500 + Math.random() * 3000;

    const intervalId = setInterval(() => {
      // 1. Trigger Fade Out
      setFadeState("out");

      setTimeout(() => {
        const currentlyActiveIds = getActiveImageIds();
        
        // 2. Find all images currently NOT displayed on the screen
        const unusedImages = allImages.filter(
          (img) => !currentlyActiveIds.includes(img.id)
        );

        if (unusedImages.length > 0) {
          // Pick a random image from the pool of unused images
          const nextImg = unusedImages[Math.floor(Math.random() * unusedImages.length)];
          setCurrentImg(nextImg);
          registerActiveImage(slotIndex, nextImg.id);
        }

        // 3. Trigger Fade In
        setFadeState("in");
      }, 500); // Wait for transition duration (500ms) to finish fade-out before changing source

    }, randomInterval);

    return () => clearInterval(intervalId);
  }, [allImages, getActiveImageIds, registerActiveImage, slotIndex]);

  return (
    <div className={cn("relative w-full h-full overflow-hidden bg-[#100B16]/20 border border-zinc-900 rounded-sm group", className)}>
      {/* Decorative mechanical scanline effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none z-10 opacity-30" />
      
      <img
        src={currentImg.src}
        alt={currentImg.alt}
        className={cn(
          "w-full h-full object-cover grayscale contrast-125 transition-all duration-500 ease-in-out group-hover:grayscale-0 group-hover:scale-105",
          fadeState === "in" ? "opacity-100 scale-100" : "opacity-0 scale-95"
        )}
        onError={(e) => {
          e.currentTarget.src = "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=600";
        }}
      />
    </div>
  );
}
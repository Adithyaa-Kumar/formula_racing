"use client";

import { useState } from "react";
import IntroLoader from "@/components/IntroLoader";

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <main className="relative min-h-screen bg-background text-white">
      {!introComplete ? (
        <IntroLoader onComplete={() => setIntroComplete(true)} />
      ) : (
        // Once the intro is done, mount the rest of your site sections
        <div className="animate-[fadeIn_0.8s_ease-out_forwards]">
          {/* <Navbar /> */}
          {/* <Hero /> */}
          {/* <Timeline /> */}
          <div className="h-screen flex items-center justify-center">
            <h1 className="text-3xl font-mono text-accent-neon">Welcome to the Dashboard</h1>
          </div>
        </div>
      )}
    </main>
  );
}
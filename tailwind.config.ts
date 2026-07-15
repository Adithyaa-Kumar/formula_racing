import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050307", // Ultra-dark near-black with a subtle purple undertone
        surface: "#100B16",    // Deep matte purple-black for cards and sections
        accent: {
          neon: "#B026FF",     // Neon purple highlight
          glow: "#D946EF",     // Secondary lighter magenta-purple for gradient effects
          muted: "#4A1D75",    // Dark background purple for borders/glow paths
        },
      },
      boxShadow: {
        'neon-glow': '0 0 15px rgba(176, 38, 255, 0.6)',
        'neon-glow-thick': '0 0 30px rgba(176, 38, 255, 0.8)',
      }
    },
  },
  plugins: [],
  module.exports = {
  theme: {
    extend: {
      animation: {
        'infinite-scroll-right': 'scroll-right 30s linear infinite',
      },
      keyframes: {
        'scroll-right': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        }
      }
    },
  },
}
};
export default config;
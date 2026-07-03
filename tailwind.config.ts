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
        brand: {
          navy: "#002161",
          blue: "#0066CC",
          sky: "#4DA6FF",
          light: "#E8F4FF",
          green: "#22C55E",
        },
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0, 33, 97, 0.08)",
        premium: "0 20px 60px rgba(0, 33, 97, 0.12)",
        lift: "0 24px 48px rgba(0, 102, 204, 0.15)",
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #002161 0%, #0066CC 50%, #4DA6FF 100%)",
        "gradient-soft": "linear-gradient(180deg, #E8F4FF 0%, #FFFFFF 100%)",
      },
    },
  },
  plugins: [],
};

export default config;

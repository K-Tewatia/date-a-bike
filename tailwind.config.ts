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
        background: "#060608",
        "secondary-bg": "#0B0B0F",
        primary: "#E85D1A",
        secondary: "#F5A623",
        foreground: "#ffffff",
      },
      fontFamily: {
        sans: ["var(--font-poppins)"],
        editorial: ["var(--font-poppins)"],
        body: ["var(--font-poppins)"],
      },
    },
  },
  plugins: [],
};
export default config;

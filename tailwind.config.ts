import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        vynto: {
          blue: "#0F4C75",
          green: "#27AE60",
          ink: "#11202A",
          mist: "#F3F7F8",
        },
      },
      boxShadow: {
        soft: "0 18px 50px rgba(15, 76, 117, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;

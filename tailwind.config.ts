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
        night: "#102238",
        navy: "#172F49",
        copper: "#E87837",
        "copper-hover": "#D06325",
        "copper-light": "#FDF3EC",
        offwhite: "#F7F8F6",
        purewhite: "#FFFFFF",
        textmuted: "#526172",
        bordergray: "#E2E7EA",
      },
    },
  },
  plugins: [],
};

export default config;

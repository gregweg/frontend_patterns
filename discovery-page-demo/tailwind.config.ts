import type { Config } from "tailwindcss";

export default {
  content: [
    "./index.html",           // root html
    "./src/**/*.{js,ts,jsx,tsx}", // all your source files
  ],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config;
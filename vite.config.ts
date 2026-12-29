import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
//adding tailwindcss
//This connects Tailwind CSS with Vite.
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
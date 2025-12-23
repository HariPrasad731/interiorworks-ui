import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/InteriorWorks-interior-ui/", // ✅ MUST match repo name
});

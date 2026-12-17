import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base relativa: funciona tanto en <usuario>.github.io como en <usuario>.github.io/<repo>/
export default defineConfig({ plugins: [react()], base: "./" });

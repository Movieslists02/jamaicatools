import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({isSsrBuild})=>({
  plugins:[react(),tailwindcss()],
  ...(isSsrBuild?{}:{build:{rollupOptions:{input:{main:"index.html",workspace:"business/workspace.html"}}}}),
}));

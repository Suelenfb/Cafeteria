import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

export default defineConfig({
  server: { port: 5173 },
  // Garante uma única cópia do React e do TanStack: duas cópias causam "Invalid hook call"
  // e a página cai na tela de erro.
  resolve: {
    dedupe: ["react", "react-dom", "@tanstack/react-router", "@tanstack/react-start"],
  },
  plugins: [
    tsConfigPaths(),
    // O servidor usa src/server.ts (tratamento de erro de SSR).
    tanstackStart({ server: { entry: "server" } }),
    viteReact(),
    tailwindcss(),
    // Build para a Vercel: gera .vercel/output.
    nitro({ preset: "vercel" }),
  ],
});

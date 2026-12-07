import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode, command }) => {
  if (command === "serve") {
    const settings = loadEnv(mode, process.cwd(), "BOUCHRA_");
    for (const [key, value] of Object.entries(settings)) {
      process.env[key] ??= value;
    }
  }

  return {
    plugins: [
      tailwindcss(),
      tanstackStart({ server: { entry: "server" } }),
      react(),
      nitro({ preset: process.env["NETLIFY"] === "true" ? "netlify" : "node-server" }),
    ],
    resolve: { tsconfigPaths: true },
  };
});

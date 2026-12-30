// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
const isProduction = process.env.GITHUB_ACTIONS === "true";

export default defineConfig({
  site: isProduction ? "https://pokemontcgpromo.online" : "http://localhost:4321",
  base: "/",
  // O CSS vai dentro do HTML: a página pinta com um pedido só, sem esperar arquivo de estilo
  build: { inlineStylesheets: "always" },
  vite: {
    plugins: [tailwindcss()]
  }
});
// vite.config.js

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
// REMOVED: import { componentTagger } from "lovable-tagger"; 
// Note: If you still need 'lovable-tagger' for local development without TS, 
// ensure the library is compatible with JS modules.

// https://vitejs.dev/config/
// Changed arrow function signature for compatibility and simplicity in JS.
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  // Ensure 'path' module is resolved.
  plugins: [
    react(), 
    // If you need componentTagger: mode === "development" && componentTagger()
  ].filter(Boolean),
  resolve: {
    alias: {
      // Node.js path is typically used for this, ensuring its path resolution is handled
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
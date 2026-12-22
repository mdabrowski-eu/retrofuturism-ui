import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import packageJson from "./package.json" with { type: "json" };

const externalPackageNames = [
  ...Object.keys(packageJson.peerDependencies),
  ...Object.keys(packageJson.dependencies),
];

function isExternalDependency(moduleId: string): boolean {
  return externalPackageNames.some(
    (packageName) => moduleId === packageName || moduleId.startsWith(`${packageName}/`),
  );
}

export default defineConfig({
  plugins: [react()],
  build: {
    emptyOutDir: false,
    sourcemap: true,
    lib: {
      entry: "src/index.ts",
      formats: ["es", "cjs"],
      fileName: (format) => (format === "es" ? "index.js" : "index.cjs"),
    },
    rolldownOptions: {
      external: isExternalDependency,
      output: {
        banner: '"use client";',
      },
    },
  },
});

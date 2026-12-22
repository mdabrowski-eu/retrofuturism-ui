import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const stylesheetNames = ["theme.css", "fonts.css"];

mkdirSync(resolve(packageRoot, "dist"), { recursive: true });

for (const stylesheetName of stylesheetNames) {
  copyFileSync(
    resolve(packageRoot, "src/styles", stylesheetName),
    resolve(packageRoot, "dist", stylesheetName),
  );
}

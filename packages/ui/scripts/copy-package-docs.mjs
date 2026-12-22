import { copyFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const repositoryRoot = resolve(packageRoot, "../..");
const documentNames = ["README.md", "LICENSE"];

for (const documentName of documentNames) {
  copyFileSync(resolve(repositoryRoot, documentName), resolve(packageRoot, documentName));
}

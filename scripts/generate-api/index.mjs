// Generates TypeScript API types from the OpenAPI document exported by the Rust API.
// The Rust export step is added together with the first endpoint (see docs/api/README.md).
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import openapiTS, { astToString } from "openapi-typescript";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const specPath = path.join(root, "packages", "api-client", "openapi.json");
const outputPath = path.join(root, "packages", "api-client", "src", "schema.d.ts");

if (!existsSync(specPath)) {
  console.error(
    `Billnosh API type generation skipped: ${path.relative(root, specPath)} does not exist.\n` +
      "Export it from the Rust API first; no OpenAPI specification exists yet.",
  );
  process.exit(1);
}

const ast = await openapiTS(pathToFileURL(specPath));
await mkdir(path.dirname(outputPath), { recursive: true });
await writeFile(outputPath, astToString(ast));
console.log(`Generated ${path.relative(root, outputPath)}`);

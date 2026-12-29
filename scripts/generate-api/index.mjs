// Exports the OpenAPI document from the Rust API and generates TypeScript
// types from it. Both outputs are committed and checked for drift in CI.
import { execFileSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import openapiTS, { astToString } from "openapi-typescript";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const specPath = path.join(root, "packages", "api-client", "openapi.json");
const outputPath = path.join(root, "packages", "api-client", "src", "schema.d.ts");

execFileSync(
  "cargo",
  ["run", "--quiet", "--locked", "-p", "billnosh-api", "--bin", "export-openapi", "--", specPath],
  { cwd: root, stdio: "inherit" },
);

const ast = await openapiTS(pathToFileURL(specPath));
await mkdir(path.dirname(outputPath), { recursive: true });
await writeFile(outputPath, astToString(ast));
console.log(`Generated ${path.relative(root, outputPath)}`);

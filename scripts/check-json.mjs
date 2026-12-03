import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const ignored = new Set(["node_modules", ".next", ".git"]);
const files = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.name.endsWith(".json")) files.push(path);
  }
}

await walk(process.cwd());
for (const file of files) JSON.parse(await readFile(file, "utf8"));
console.log(`JSON validation passed (${files.length} files).`);

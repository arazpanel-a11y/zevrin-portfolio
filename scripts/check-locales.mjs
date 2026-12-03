import { readFile } from "node:fs/promises";

const fa = JSON.parse(await readFile(new URL("../src/messages/fa.json", import.meta.url), "utf8"));
const en = JSON.parse(await readFile(new URL("../src/messages/en.json", import.meta.url), "utf8"));

function flatten(value, prefix = "", output = new Set()) {
  for (const [key, child] of Object.entries(value)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (child && typeof child === "object" && !Array.isArray(child)) flatten(child, path, output);
    else output.add(path);
  }
  return output;
}

const faKeys = flatten(fa);
const enKeys = flatten(en);
const missingInEnglish = [...faKeys].filter((key) => !enKeys.has(key));
const missingInPersian = [...enKeys].filter((key) => !faKeys.has(key));

if (missingInEnglish.length || missingInPersian.length) {
  console.error("Locale message keys do not match.");
  if (missingInEnglish.length) console.error("Missing in en:", missingInEnglish.join(", "));
  if (missingInPersian.length) console.error("Missing in fa:", missingInPersian.join(", "));
  process.exit(1);
}

console.log(`Locale message structure is aligned (${faKeys.size} keys).`);

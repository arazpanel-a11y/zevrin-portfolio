import { execFileSync } from "node:child_process";

const requiredNode = { major: 26, minor: 14 };
const [major, minor] = process.versions.node.split(".").map(Number);
if (major !== requiredNode.major || minor < requiredNode.minor) {
  console.error(`Node.js ${requiredNode.major}.${requiredNode.minor}.x is required; found ${process.versions.node}.`);
  process.exit(1);
}

let pnpmVersion;
try {
  pnpmVersion = execFileSync("pnpm", ["--version"], { encoding: "utf8" }).trim();
} catch {
  console.error("pnpm 12.25.1 is required. Install it with: npm install --global pnpm@12.25.1");
  process.exit(1);
}

if (pnpmVersion !== "12.25.1") {
  console.error(`pnpm 12.25.1 is required; found ${pnpmVersion}.`);
  process.exit(1);
}

console.log(`Environment OK — Node.js ${process.versions.node}, pnpm ${pnpmVersion}.`);

import fs from "fs";
import path from "path";

const root = path.resolve("client", "src");

function maybeFixFile(fullPath) {
  const dir = path.dirname(fullPath);
  const base = path.basename(fullPath);
  if (base.endsWith("jsx") && !base.endsWith(".jsx")) {
    const fixed = base.replace(/jsx$/, ".jsx");
    fs.renameSync(fullPath, path.join(dir, fixed));
    return true;
  }
  if (base.endsWith("js") && !base.endsWith(".js")) {
    const fixed = base.replace(/js$/, ".js");
    fs.renameSync(fullPath, path.join(dir, fixed));
    return true;
  }
  return false;
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else {
      maybeFixFile(full);
    }
  }
}

console.log(`Fixing bad extensions under: ${root}`);
walk(root);
console.log("Done fixing extensions.");



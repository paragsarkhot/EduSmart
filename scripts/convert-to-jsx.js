import fs from "fs";
import path from "path";

const root = path.resolve("client", "src");

function shouldSkip(filePath) {
  return filePath.endsWith(".d.ts");
}

function renameExtension(filePath) {
  if (shouldSkip(filePath)) return;
  if (filePath.endsWith(".tsx")) {
    const newPath = filePath.slice(0, -4) + "jsx";
    fs.renameSync(filePath, newPath);
    return { from: filePath, to: newPath };
  }
  if (filePath.endsWith(".ts")) {
    const newPath = filePath.slice(0, -2) + "js";
    fs.renameSync(filePath, newPath);
    return { from: filePath, to: newPath };
  }
}

function walkAndRename(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkAndRename(full);
    } else {
      renameExtension(full);
    }
  }
}

console.log(`Renaming TypeScript files to JavaScript/JSX under: ${root}`);
walkAndRename(root);
console.log("Done.");



import fs from "fs";
import path from "path";

const roots = [
  path.resolve("client", "src", "components"),
  path.resolve("client", "src", "components", "ui"),
];

function transform(content) {
  let out = content;
  out = out.replace(/,\s*type\s+\w+\s*/g, " ");
  out = out.replace(/^\s*type\s+\w+[\s\S]*?\n(?=\S|$)/gm, "");
  out = out.replace(/^\s*interface\s+\w+[\s\S]*?\n\}/gm, "");
  // remove React.forwardRef<...>( including multi-line generic params
  out = out.replace(/React\.forwardRef<([\s\S]*?)>\(/g, "React.forwardRef(");
  out = out.replace(/\s+as\s+const/g, "");
  // remove simple postfix non-null assertions: identifier! or )! before ] or .
  out = out.replace(/([\w\)])!([\]\.])/g, "$1$2");
  return out;
}

function processFile(file) {
  if (!file.endsWith(".jsx")) return;
  const src = fs.readFileSync(file, "utf8");
  const out = transform(src);
  if (out !== src) {
    fs.writeFileSync(file, out, "utf8");
    return true;
  }
  return false;
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else processFile(full);
  }
}

for (const r of roots) {
  if (fs.existsSync(r)) walk(r);
}
console.log("TS patterns stripped in JSX files.");



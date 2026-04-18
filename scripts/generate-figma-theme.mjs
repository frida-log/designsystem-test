/**
 * Figma variable defs → theme.css (hex/px only) + theme.js (var refs)
 * Run: node scripts/generate-figma-theme.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const defs = JSON.parse(
  fs.readFileSync(path.join(__dirname, "figma-variable-defs.json"), "utf8"),
);

function slug(s) {
  return s
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function isColor(v) {
  return typeof v === "string" && /^#([0-9a-f]{3,8})$/i.test(v.trim());
}

function isPlainNumber(v) {
  return typeof v === "string" && /^-?\d+(\.\d+)?$/.test(v.trim());
}

function toPx(v) {
  const n = v.trim();
  if (n.includes(".")) return `${n}px`;
  return `${parseFloat(n)}px`;
}

const colorVars = {};
const sizeVars = {};
const typoVars = {};

for (const [key, val] of Object.entries(defs)) {
  if (typeof val !== "string") continue;
  if (val.startsWith("Font(") || val.startsWith("Effect(")) continue;

  if (isColor(val)) {
    colorVars[`--figma-color-${slug(key)}`] = val.trim();
    continue;
  }

  const k = key.toLowerCase();
  const kslug = slug(key);

  if (k.includes("font family") || k === "family mono") {
    const stack =
      k === "family mono"
        ? `"${val.trim()}", ui-monospace, monospace`
        : val.includes(",")
          ? val
          : `"${val.trim()}", ui-sans-serif, system-ui, sans-serif`;
    typoVars[`--figma-typo-${kslug}`] = stack;
    continue;
  }

  if (k.includes("code/font family")) {
    typoVars[`--figma-typo-${kslug}`] = `"${val.trim()}", ui-monospace, monospace`;
    continue;
  }

  if (
    k.includes("font weight") ||
    k === "weight regular" ||
    k === "weight bold" ||
    (k.includes("font weight") && isPlainNumber(val))
  ) {
    typoVars[`--figma-typo-${kslug}`] = val.trim();
    continue;
  }

  if (isPlainNumber(val)) {
    if (
      k.includes("size") ||
      k.startsWith("scale ") ||
      k === "icon/small"
    ) {
      typoVars[`--figma-typo-${kslug}`] = toPx(val);
      continue;
    }
    if (
      k.includes("space") ||
      k.includes("padding") ||
      k.includes("radius") ||
      k.includes("device") ||
      k.includes("depth") ||
      k === "border-width" ||
      k === "stroke/border"
    ) {
      sizeVars[`--figma-size-${kslug}`] = toPx(val);
      continue;
    }
    sizeVars[`--figma-size-${kslug}`] = toPx(val);
  }
}

const lineHeights = {
  "--figma-typo-line-height-tight": "1.2",
  "--figma-typo-line-height-body": "1.4",
  "--figma-typo-line-height-code": "1.3",
};

const css = [];
css.push(`/* Auto-generated from Figma variables — literal hex/px only */`);
css.push(`:root {`);
for (const [k, v] of Object.entries({ ...colorVars, ...sizeVars, ...typoVars })) {
  css.push(`  ${k}: ${v};`);
}
css.push(`  --color-legacy-yellowgreen: #d0ff0c;`);
css.push(`}`);
css.push(``);
css.push(`:root {`);
for (const [k, v] of Object.entries(lineHeights)) {
  css.push(`  ${k}: ${v};`);
}
css.push(`}`);
css.push(``);

fs.writeFileSync(path.join(root, "theme.css"), css.join("\n"), "utf8");

const allNames = [
  ...Object.keys(colorVars),
  ...Object.keys(sizeVars),
  ...Object.keys(typoVars),
  ...Object.keys(lineHeights),
];

function flatMap(prefix, names) {
  const out = {};
  for (const name of names) {
    if (!name.startsWith(prefix)) continue;
    const key = name.slice(prefix.length);
    out[key] = `var(${name})`;
  }
  return out;
}

const themeJs = `/** Figma tokens — use var() only; hex lives in theme.css */
export const figmaTheme = {
  color: ${JSON.stringify(flatMap("--figma-color-", allNames), null, 2)},
  size: ${JSON.stringify(flatMap("--figma-size-", allNames), null, 2)},
  typo: ${JSON.stringify(flatMap("--figma-typo-", allNames), null, 2)},
  lineHeight: {
    tight: "var(--figma-typo-line-height-tight)",
    body: "var(--figma-typo-line-height-body)",
    code: "var(--figma-typo-line-height-code)",
  },
};

export const figmaVarNames = ${JSON.stringify(allNames, null, 2)};
`;

fs.writeFileSync(path.join(root, "theme.js"), themeJs, "utf8");

console.log(
  "Wrote theme.css, theme.js | colors:",
  Object.keys(colorVars).length,
  "sizes:",
  Object.keys(sizeVars).length,
  "typo:",
  Object.keys(typoVars).length,
);

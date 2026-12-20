import { readdir, readFile, stat } from "node:fs/promises";
import { extname, join, relative, resolve } from "node:path";

const SKIP_DIRS = new Set(["node_modules", ".git", "dist", "build", "coverage", ".next", ".nuxt", ".svelte-kit", "vendor"]);
const MAX_FILES = 500;

function parseArgs(argv) {
  const options = { target: ".", json: false, quiet: false };
  for (const arg of argv) {
    if (arg === "--json") options.json = true;
    else if (arg === "--quiet") options.quiet = true;
    else if (arg.startsWith("--")) throw new Error(`unknown check option "${arg}"`);
    else options.target = arg;
  }
  return options;
}

async function collect(target) {
  const info = await stat(target);
  if (info.isFile()) return [target];
  const files = [];
  async function walk(dir) {
    if (files.length >= MAX_FILES) return;
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (files.length >= MAX_FILES) return;
      if (entry.name.startsWith(".") || SKIP_DIRS.has(entry.name)) continue;
      const path = join(dir, entry.name);
      if (entry.isDirectory()) await walk(path);
      else if ([".html", ".htm", ".css"].includes(extname(entry.name).toLowerCase())) files.push(path);
    }
  }
  await walk(target);
  return files;
}

const lineAt = (text, index) => text.slice(0, index).split("\n").length;

function add(findings, file, text, index, severity, rule, message) {
  findings.push({ file, line: lineAt(text, Math.max(0, index)), severity, rule, message });
}

function stripTags(value) {
  return value.replace(/<[^>]*>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim();
}

function checkHtml(file, text, findings) {
  if (!/<!doctype\s+html/i.test(text)) add(findings, file, text, 0, "warn", "doctype", "Missing <!doctype html>.");
  const html = text.match(/<html\b[^>]*>/i);
  if (!html) add(findings, file, text, 0, "fail", "landmark", "Missing <html> element.");
  else if (!/\blang\s*=\s*["'][^"']+["']/i.test(html[0])) add(findings, file, text, html.index, "fail", "language", "Set a lang attribute on <html>.");

  const viewport = text.match(/<meta\b[^>]*name\s*=\s*["']viewport["'][^>]*>/i);
  if (!viewport) add(findings, file, text, 0, "fail", "viewport", "Add a viewport meta tag.");
  else if (/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(?:\.0)?\b/i.test(viewport[0])) {
    add(findings, file, text, viewport.index, "fail", "zoom", "Do not disable pinch zoom or cap maximum-scale at 1.");
  }

  const title = text.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  if (!title || !stripTags(title[1])) add(findings, file, text, 0, "fail", "title", "Add a non-empty <title>.");
  if (!/<meta\b[^>]*name\s*=\s*["']description["']/i.test(text)) add(findings, file, text, 0, "warn", "description", "Add a meta description.");
  if (!/<main\b/i.test(text)) add(findings, file, text, 0, "warn", "landmark", "Add a <main> landmark.");
  if (!/<h1\b/i.test(text)) add(findings, file, text, 0, "fail", "heading", "Add one <h1>.");
  else if ((text.match(/<h1\b/gi) ?? []).length > 1) add(findings, file, text, text.search(/<h1\b/i), "fail", "heading", "Use exactly one <h1>.");

  const headings = [...text.matchAll(/<h([1-6])\b/gi)].map((m) => ({ level: Number(m[1]), index: m.index }));
  for (let i = 1; i < headings.length; i += 1) {
    if (headings[i].level - headings[i - 1].level > 1) {
      add(findings, file, text, headings[i].index, "warn", "heading-order", `Heading level jumps from h${headings[i - 1].level} to h${headings[i].level}.`);
    }
  }

  for (const match of text.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt\s*=/i.test(match[0])) add(findings, file, text, match.index, "fail", "img-alt", "Image is missing an alt attribute (use alt=\"\" if decorative).");
    if (!/\b(width|height)\s*=/i.test(match[0]) && !/loading\s*=\s*["']lazy/i.test(match[0])) {
      add(findings, file, text, match.index, "warn", "img-size", "Reserve image dimensions to avoid layout shift.");
    }
  }

  for (const match of text.matchAll(/<button\b[^>]*>([\s\S]*?)<\/button>/gi)) {
    const hasName = stripTags(match[1]) || /\baria-label(?:ledby)?\s*=/i.test(match[0]) || /\btitle\s*=/i.test(match[0]);
    if (!hasName) add(findings, file, text, match.index, "fail", "button-name", "Button has no accessible name.");
    if (!/\btype\s*=/i.test(match[0])) add(findings, file, text, match.index, "warn", "button-type", "Set type=\"button\" on non-submit buttons.");
  }

  for (const match of text.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const attrs = match[1];
    if (!/\bhref\s*=/i.test(attrs)) continue;
    const hasName = stripTags(match[2]) || /\baria-label(?:ledby)?\s*=/i.test(attrs);
    if (!hasName) add(findings, file, text, match.index, "fail", "link-name", "Link has no accessible name.");
    if (/\bhref\s*=\s*["']#["']/i.test(attrs)) add(findings, file, text, match.index, "warn", "dead-link", "Link points to \"#\".");
  }

  for (const match of text.matchAll(/<input\b[^>]*>/gi)) {
    const tag = match[0];
    if (/\btype\s*=\s*["'](?:hidden|submit|button|reset|image)["']/i.test(tag)) continue;
    const id = tag.match(/\bid\s*=\s*["']([^"']+)["']/i)?.[1];
    const before = text.slice(0, match.index);
    const wrapped = /<label\b[^>]*>(?:(?!<\/label>)[\s\S])*$/i.test(before) && text.slice(match.index).includes("</label>");
    const labelled =
      /\baria-label(?:ledby)?\s*=/i.test(tag) ||
      wrapped ||
      (id && new RegExp(`<label\\b[^>]*\\bfor\\s*=\\s*["']${id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["']`, "i").test(text));
    if (!labelled) add(findings, file, text, match.index, "warn", "input-label", "Input has no visible label or accessible name.");
  }

  if (/<svg\b[^>]*\brole\s*=\s*["']img["'][^>]*>/i.test(text)) {
    for (const match of text.matchAll(/<svg\b[^>]*\brole\s*=\s*["']img["'][^>]*>/gi)) {
      const slice = text.slice(match.index, match.index + 1600);
      if (!/<title\b/i.test(slice) && !/\baria-label(?:ledby)?\s*=/i.test(match[0])) {
        add(findings, file, text, match.index, "warn", "svg-name", "SVG with role=\"img\" needs a <title> or aria-label.");
      }
    }
  }

  for (const match of text.matchAll(/<table\b[^>]*>/gi)) {
    const slice = text.slice(match.index, text.indexOf("</table>", match.index) + 8);
    if (!/<th\b/i.test(slice)) add(findings, file, text, match.index, "warn", "table-header", "Table has no header cells.");
    if (!/<caption\b/i.test(slice) && !/\baria-label(?:ledby)?\s*=/i.test(match[0])) add(findings, file, text, match.index, "warn", "table-name", "Table has no caption or accessible name.");
  }

  const placeholder = text.match(/lorem ipsum|dolor sit amet/i);
  if (placeholder) add(findings, file, text, placeholder.index, "fail", "placeholder-copy", "Replace lorem ipsum with real content.");
}

function checkCss(file, text, findings) {
  const reducedMotion = /prefers-reduced-motion/i.test(text);
  for (const match of text.matchAll(/animation(?:-iteration-count)?\s*:[^;]*(?:infinite|\b\d{2,}\b)/gi)) {
    add(findings, file, text, match.index, reducedMotion ? "info" : "warn", "animation-loop", reducedMotion ? "Infinite animation, but this stylesheet handles reduced motion." : "Long or infinite animation; add a reduced-motion fallback or make it essential.");
  }
  for (const match of text.matchAll(/transition\s*:\s*all\b/gi)) {
    add(findings, file, text, match.index, "warn", "transition-all", "Animate specific properties instead of \"all\".");
  }
  for (const match of text.matchAll(/(?:transition|animation)(?:-duration)?\s*:[^;]*?\b([1-9]\d{3,})ms/gi)) {
    if (Number(match[1]) > 1000) add(findings, file, text, match.index, "warn", "slow-motion", `Motion of ${match[1]}ms is slow for interface feedback.`);
  }
  const outlineNone = /outline\s*:\s*(?:none|0)/i.exec(text);
  if (outlineNone && !/:focus-visible/.test(text)) {
    add(findings, file, text, outlineNone.index, "warn", "focus-outline", "Outline is removed without a :focus-visible replacement.");
  }
}

export async function check(argv) {
  const options = parseArgs(argv);
  const target = resolve(options.target);
  let files;
  try {
    files = await collect(target);
  } catch (error) {
    throw new Error(`cannot read ${options.target}: ${error.code === "ENOENT" ? "no such file or directory" : error.message}`);
  }
  if (!files.length) throw new Error(`no HTML or CSS files found in ${options.target}`);

  const findings = [];
  for (const file of files) {
    const text = await readFile(file, "utf8");
    const display = relative(process.cwd(), file) || file;
    if (extname(file).toLowerCase() === ".css") checkCss(display, text, findings);
    else checkHtml(display, text, findings);
  }

  const summary = {
    files: files.length,
    fail: findings.filter((f) => f.severity === "fail").length,
    warn: findings.filter((f) => f.severity === "warn").length,
    info: findings.filter((f) => f.severity === "info").length,
  };

  if (options.json) {
    console.log(JSON.stringify({ tool: "ares", version: 1, target: relative(process.cwd(), target) || ".", summary, findings }, null, 2));
  } else {
    if (!options.quiet || summary.fail) {
      console.log(`ARES check / ${summary.files} files`);
    }
    const grouped = new Map();
    for (const finding of findings) {
      if (!grouped.has(finding.file)) grouped.set(finding.file, []);
      grouped.get(finding.file).push(finding);
    }
    for (const [file, items] of grouped) {
      console.log(`\n${file}`);
      for (const finding of items) {
        if (options.quiet && finding.severity !== "fail") continue;
        console.log(`  ${finding.severity.toUpperCase().padEnd(4)} ${String(finding.line).padStart(4)}  ${finding.message} [${finding.rule}]`);
      }
    }
    console.log(`\n${summary.fail} fail / ${summary.warn} warn / ${summary.info} info / ${summary.files} files${summary.fail ? "" : " — no objective failures"}`);
  }

  return summary.fail ? 1 : 0;
}

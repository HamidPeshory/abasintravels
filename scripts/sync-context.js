#!/usr/bin/env node

/**
 * sync-context.js
 *
 * Scans the Abasin Travels project and generates/updates AGENTS.md
 * with comprehensive project context for AI tools.
 *
 * Usage: node scripts/sync-context.js | npm run sync
 * Security: Only reads env var NAMES, never values.
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

// ─── Helpers ──────────────────────────────────────────────────────────────

function readFile(relPath) {
  try {
    return fs.readFileSync(path.join(ROOT, relPath), "utf-8");
  } catch {
    return null;
  }
}

function listFiles(relDir, ext) {
  try {
    return fs
      .readdirSync(path.join(ROOT, relDir))
      .filter((f) => f.endsWith(ext))
      .map((f) => ({ name: f, path: `${relDir}/${f}` }));
  } catch {
    return [];
  }
}

function scanPackageJson(relPath) {
  const raw = readFile(relPath);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function scanEnvVarNames(relPath) {
  const raw = readFile(relPath);
  if (!raw) return [];
  return raw
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#") && !l.startsWith("//"))
    .map((l) => l.split("=")[0].trim())
    .filter((n) => n.length > 0);
}

function scanModels() {
  const files = listFiles("backend/models", ".js");
  const models = [];
  for (const file of files) {
    const raw = readFile(file.path);
    if (!raw) continue;
    const nameMatch = raw.match(
      /mongoose\.model\s*\(\s*['"](\w+)['"]/
    );
    const fields = [];
    const fieldRegex = /(\w+):\s*\{([^}]+)\}/g;
    let match;
    while ((match = fieldRegex.exec(raw)) !== null) {
      const [, fieldName, config] = match;
      if (["timestamps"].includes(fieldName)) continue;
      const typeMatch = config.match(/type:\s*(\w+)/);
      const requiredMatch = config.match(
        /required:\s*(?:\[)?(?:true|['"][^'"]+['"])/
      );
      const enumMatch = config.match(/enum:\s*\[([^\]]+)\]/);
      const defaultMatch = config.match(/default:\s*(.+?)(?:,|\s*$)/m);
      fields.push({
        name: fieldName,
        type: typeMatch ? typeMatch[1] : "Mixed",
        required: !!requiredMatch,
        enum: enumMatch
          ? enumMatch[1]
              .replace(/['"]/g, "")
              .split(",")
              .map((s) => s.trim())
          : null,
        default: defaultMatch ? defaultMatch[1].trim() : null,
      });
    }
    models.push({
      name: nameMatch ? nameMatch[1] : file.name.replace(".js", ""),
      fields,
      hasTimestamps: raw.includes("timestamps: true"),
    });
  }
  return models;
}

function scanRoutes() {
  const raw = readFile("backend/server.js");
  if (!raw) return [];
  const routes = [];
  const routeRegex =
    /app\.(get|post|put|delete|patch)\s*\(\s*['"`]([^'"]+)['"`]/g;
  let match;
  while ((match = routeRegex.exec(raw)) !== null)
    routes.push({ method: match[1].toUpperCase(), path: match[2] });
  const mountRegex =
    /app\.use\s*\(\s*['"`]([^'"]+)['"`]\s*,\s*(\w+)/g;
  while ((match = mountRegex.exec(raw)) !== null)
    routes.push({ method: "MOUNT", path: match[1], handler: match[2] });
  return routes;
}

function scanFrontendPages() {
  const pages = [];
  function scan(dir) {
    try {
      for (const entry of fs.readdirSync(path.join(ROOT, dir), {
        withFileTypes: true,
      })) {
        const full = `${dir}/${entry.name}`;
        if (
          entry.isDirectory() &&
          !entry.name.startsWith(".") &&
          entry.name !== "node_modules"
        )
          scan(full);
        else if (entry.name === "page.tsx" || entry.name === "page.jsx") {
          const raw = readFile(full);
          const route = full
            .replace("frontend/app", "")
            .replace(/\/page\.(tsx|jsx)$/, "")
            .replace(/^$/, "/");
          pages.push({
            route,
            file: full,
            hasMetadata:
              raw?.includes("export const metadata") || false,
          });
        }
      }
    } catch {}
  }
  scan("frontend/app");
  return pages;
}

function scanComponents() {
  return listFiles("frontend/components", ".tsx").map((file) => {
    const raw = readFile(file.path);
    return {
      name: file.name.replace(".tsx", ""),
      file: file.path,
      isClient:
        raw?.includes('"use client"') || raw?.includes("'use client'"),
    };
  });
}

function scanApiClient() {
  const raw = readFile("frontend/lib/api.ts");
  if (!raw) return { functions: [], interfaces: [] };
  const functions = [];
  const interfaces = [];
  let m;
  const fR = /export\s+(?:async\s+)?function\s+(\w+)/g;
  while ((m = fR.exec(raw)) !== null) functions.push(m[1]);
  const iR = /export\s+interface\s+(\w+)/g;
  while ((m = iR.exec(raw)) !== null) interfaces.push(m[1]);
  return { functions, interfaces };
}

// ─── AGENTS.md Generator ────────────────────────────────────────────────

function generateAgentsMd() {
  const now = new Date().toISOString().split("T")[0];
  const bp = scanPackageJson("backend/package.json");
  const fp = scanPackageJson("frontend/package.json");
  const envVars = scanEnvVarNames("backend/.env");
  const models = scanModels();
  const routes = scanRoutes();
  const pages = scanFrontendPages();
  const components = scanComponents();
  const api = scanApiClient();

  let md = "";

  // Header
  md += `# AGENTS.md — Project Context for AI Tools\n\n`;
  md += `> **Auto-generated** by \`scripts/sync-context.js\` — do not edit manually.\n`;
  md += `> Last synced: ${now}\n\n`;
  md += `> AI tools (opencode, Cursor, Copilot, Windsurf, Aider, etc.) read this file\n`;
  md += `> to understand the project before making changes.\n\n---\n\n`;

  // 1. Project Identity
  md += `## 1. Project Identity\n\n`;
  md += `| Field | Value |\n|-------|-------|\n`;
  md += `| **Name** | Abasin Travels |\n`;
  md += `| **Description** | Full-stack travel & tourism web application |\n`;
  md += `| **Live URL** | https://abasintravels.com |\n`;
  md += `| **Repository** | https://github.com/AlHamidMehmood/abasintravels |\n`;
  md += `| **Contact** | Irfan Ahmad Jaleel — seeyou@abasintravels.com — +92 333 9105205 |\n`;
  md += `| **WhatsApp** | https://wa.me/923339105205 |\n\n`;

  // 2. Architecture
  md += `## 2. Architecture\n\n`;
  md += `- **Pattern:** Decoupled MVC — frontend and backend are separate codebases\n`;
  md += `- **Deployment:** Combined into single Express app — frontend statically exported to \`backend/public/\`\n`;
  md += `- **Single process:** Express handles API routes (\`/api/*\`) and static files (\`/*\`) on one port\n`;
  md += `- **Database:** MongoDB Atlas with Mongoose ODM\n`;
  md += `- **Image hosting:** Cloudinary (prepared for future upload features)\n\n`;

  // 3. Tech Stack
  md += `## 3. Tech Stack\n\n`;
  md += `### Backend\n\n| Package | Version | Purpose |\n|---------|---------|----------|\n`;
  if (bp) {
    const t = {
      express: "HTTP server",
      mongoose: "MongoDB ODM",
      cors: "CORS",
      dotenv: "Env vars",
      cloudinary: "Image hosting",
      multer: "File upload",
      "multer-storage-cloudinary": "Multer→Cloudinary",
      nodemon: "Dev auto-restart",
    };
    for (const [p, d] of Object.entries(t)) {
      const v = bp.dependencies?.[p] || bp.devDependencies?.[p];
      if (v) md += `| ${p} | ${v} | ${d} |\n`;
    }
    md += `| **Module system** | ${bp.type || "commonjs"} | ES Modules |\n`;
  }
  md += `\n### Frontend\n\n| Package | Version | Purpose |\n|---------|---------|----------|\n`;
  if (fp) {
    const t = {
      next: "React framework (static export)",
      react: "UI library",
      "react-dom": "React DOM",
      "next-themes": "Dark/light mode",
      "lucide-react": "Icons",
      tailwindcss: "Utility CSS",
      typescript: "Type system",
    };
    for (const [p, d] of Object.entries(t)) {
      const v = fp.dependencies?.[p] || fp.devDependencies?.[p];
      if (v) md += `| ${p} | ${v} | ${d} |\n`;
    }
  }
  md += `\n### Infrastructure\n\n| Service | Purpose |\n|---------|----------|\n`;
  md += `| MongoDB Atlas | Cloud database (free M0 tier) |\n`;
  md += `| Cloudinary | Image hosting |\n`;
  md += `| GitHub | Source control + auto-deploy |\n`;
  md += `| Hostinger | Production hosting (Node.js 20.x) |\n\n`;

  // 4. API Reference
  md += `## 4. API Reference\n\n`;
  md += `| Method | Path | Description |\n|--------|------|-------------|\n`;
  for (const r of routes) {
    if (r.method === "MOUNT")
      md += `| MOUNT | \`${r.path}\` | Router mount → ${r.handler} |\n`;
    else
      md += `| ${r.method} | \`${r.path}\` | ${r.path === "/health" ? "Health check" : "Endpoint"} |\n`;
  }
  md += `\n**POST /api/inquiries** — \`{ fullName, email, phone, service, customService? }\` → 201\n`;
  md += `**GET /api/inquiries** — Returns \`{ success, count, data: [...] }\`\n\n`;
  md += `**Service enum:** airline-tickets | star-umrah | umrah-visa | holy-city-transport | hotel-reservations | travel-insurance | other\n\n`;

  // 5. Database Schema
  md += `## 5. Database Schema\n\n`;
  md += `### Inquiry Model\n\n| Field | Type | Required | Notes |\n|-------|------|----------|-------|\n`;
  for (const model of models) {
    for (const f of model.fields) {
      let notes = "";
      if (f.enum) notes = `Enum: ${f.enum.join(", ")}`;
      if (f.default)
        notes += (notes ? " | " : "") + `Default: ${f.default}`;
      md += `| ${f.name} | ${f.type} | ${f.required ? "Yes" : "No"} | ${notes || "—"} |\n`;
    }
    if (model.hasTimestamps)
      md += `| createdAt/updatedAt | Date | Auto | Timestamps enabled |\n`;
  }
  md += `\n`;

  // 6. Frontend Routes
  md += `## 6. Frontend Routes\n\n| Route | File | Metadata |\n|-------|------|----------|\n`;
  for (const p of pages)
    md += `| \`${p.route}\` | ${p.file} | ${p.hasMetadata ? "Custom" : "Default"} |\n`;
  md += `\n> ⚠️ \`/services\` is linked in Navbar/Footer but has no page — results in 404.\n\n`;

  // 7. Components
  md += `## 7. Components\n\n| Component | Type | Description |\n|-----------|------|-------------|\n`;
  const descs = {
    ThemeProvider: "next-themes wrapper",
    Navbar: "Sticky glassmorphism nav",
    Footer: "Site footer",
    ServiceCard: "Service display card",
    ContactForm: "Inquiry form with validation",
  };
  for (const c of components)
    md += `| ${c.name} | ${c.isClient ? "Client" : "Server"} | ${descs[c.name] || "Component"} |\n`;
  md += `\n`;

  // 8. Build Pipeline
  md += `## 8. Build Pipeline\n\n`;
  md += "```bash\n";
  md += `# Development\n`;
  md += `cd backend && npm run dev       # Backend (port 5000)\n`;
  md += `cd frontend && npm run dev       # Frontend (port 3000)\n\n`;
  md += `# Production build (Hostinger auto-runs)\n`;
  md += `cd backend && npm run build      # Builds frontend → copies to public/\n`;
  md += `# Steps: npm install → next build → cp out/ public/ → cleanup\n`;
  md += "```\n\n";

  // 9. Environment Variables
  md += `## 9. Environment Variables\n\n`;
  md += `> ⚠️ Only NAMES listed — never commit actual values.\n\n`;
  md += `| Variable | Purpose |\n|----------|----------|\n`;
  const p = {
    PORT: "Server port",
    NODE_ENV: "Environment mode",
    MONGO_URI: "MongoDB connection string",
    CLOUDINARY_CLOUD_NAME: "Cloudinary account",
    CLOUDINARY_API_KEY: "Cloudinary key",
    CLOUDINARY_API_SECRET: "Cloudinary secret",
  };
  for (const v of envVars)
    md += `| \`${v}\` | ${p[v] || "Config"} |\n`;
  md += `\nAll in \`backend/.env\` (gitignored). Production: Hostinger env panel.\n\n`;

  // 10. Coding Conventions
  md += `## 10. Coding Conventions\n\n`;
  md += `- **Modules:** ES Modules (\`import\`/\`export\`) everywhere\n`;
  md += `- **Backend:** Express + Mongoose, plain JavaScript\n`;
  md += `- **Frontend:** TypeScript, App Router, React 19\n`;
  md += `- **Styling:** Tailwind CSS v4, glassmorphism utilities, dark mode via next-themes\n`;
  md += `- **Components:** Client (\`"use client"\`) for interactive, Server (default) for static\n`;
  md += `- **Errors:** Express error middleware, async controllers with \`try/catch\`\n`;
  md += `- **DB:** Graceful degradation — server starts without MongoDB\n\n`;

  // 11. Known Issues
  md += `## 11. Known Issues\n\n| Issue | Severity |\n|-------|----------|\n`;
  md += `| Missing /services page | Medium |\n`;
  md += `| Test script uses \`name\` instead of \`fullName\` | Low |\n`;
  md += `| Upload middleware unused | Low |\n\n`;

  // 12. Commands
  md += `## 12. Development Commands\n\n`;
  md += "```bash\n";
  md += `npm run sync                     # Regenerate AGENTS.md\n`;
  md += `cd backend && npm run dev        # Start backend\n`;
  md += `cd frontend && npm run dev       # Start frontend\n`;
  md += `cd backend && npm run build      # Full production build\n`;
  md += `cd backend && node scripts/test-inquiry.js  # Test API\n`;
  md += `git add . && git commit -m "msg" # Pre-commit hook syncs AGENTS.md\n`;
  md += `git push origin main             # Triggers Hostinger deploy\n`;
  md += "```\n\n";

  md += `---\n*Auto-generated by \`scripts/sync-context.js\` — run \`npm run sync\` to update.*\n`;

  return md;
}

// ─── Main ────────────────────────────────────────────────────────────────

console.log("🔄 Scanning project...");
const md = generateAgentsMd();
fs.writeFileSync(path.join(ROOT, "AGENTS.md"), md, "utf-8");
const lines = md.split("\n").length;
console.log(`✅ AGENTS.md generated (${lines} lines)`);
console.log(`   Path: ${path.join(ROOT, "AGENTS.md")}`);

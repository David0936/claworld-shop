#!/usr/bin/env node
/**
 * Claworld Shop — Local Sync CLI
 * 
 * Usage:
 *   1. First: node sync-to-local.js --login <email> <password>
 *      → Saves credentials to ~/.openclaw/shop-auth.json
 *   2. Sync: node sync-to-local.js
 *      → Fetches all purchased skins and syncs to ~/.openclaw/skins/
 *
 * The manifest at ~/.openclaw/skins/manifest.json is read by Claworld panel
 */

import fs from "fs";
import path from "path";
import https from "https";
import http from "http";
import { fileURLToPath } from "url";
import { createHash } from "crypto";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OPENCLAW_DIR = path.join(process.env.HOME || "", ".openclaw");
const AUTH_FILE = path.join(OPENCLAW_DIR, "shop-auth.json");
const SKINS_DIR = path.join(OPENCLAW_DIR, "skins");
const MANIFEST_FILE = path.join(SKINS_DIR, "manifest.json");

const API_BASE = "https://shop.claworld.ai"; // Change to http://localhost:3000 for local dev

// ─────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────

function loadManifest() {
  if (!fs.existsSync(MANIFEST_FILE)) return { version: 1, skins: [] };
  try {
    return JSON.parse(fs.readFileSync(MANIFEST_FILE, "utf-8"));
  } catch { return { version: 1, skins: [] }; }
}

function saveManifest(manifest) {
  if (!fs.existsSync(SKINS_DIR)) fs.mkdirSync(SKINS_DIR, { recursive: true });
  fs.writeFileSync(MANIFEST_FILE, JSON.stringify(manifest, null, 2));
}

function loadAuth() {
  if (!fs.existsSync(AUTH_FILE)) {
    console.error("❌  Not logged in. Run with --login <email> <password> first.");
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(AUTH_FILE, "utf-8"));
}

function httpReq(method, urlPath, body, token) {
  return new Promise((resolve, reject) => {
    const urlStr = urlPath.startsWith("http") ? urlPath : API_BASE + urlPath;
    const urlObj = new URL(urlStr);
    const isHttps = urlObj.protocol === "https:";
    const lib = isHttps ? https : http;

    const options = {
      hostname: urlObj.hostname,
      port: urlObj.port || (isHttps ? 443 : 3000),
      path: urlObj.pathname + urlObj.search,
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    };

    const req = lib.request(options, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        try { resolve({ status: res.statusCode, data: JSON.parse(data) }); }
        catch { resolve({ status: res.statusCode, data }); }
      });
    });

    req.on("error", reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const isHttps = urlObj.protocol === "https:";
    const lib = isHttps ? https : http;

    const req = lib.get(url, { headers: { "User-Agent": "Claworld-Sync-CLI/1.0" } }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return downloadFile(res.headers.location, destPath).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Download failed: ${res.statusCode}`));
      }
      const stream = fs.createWriteStream(destPath);
      res.pipe(stream);
      stream.on("finish", () => resolve());
      stream.on("error", reject);
    });
    req.on("error", reject);
  });
}

// ─────────────────────────────────────────
// Commands
// ─────────────────────────────────────────

async function cmdLogin(email, password) {
  console.log("🔐  Logging in to Claworld Shop...");
  const res = await httpReq("POST", "/api/auth/login", { email, password });

  if (res.statusCode !== 200) {
    console.error(`❌  Login failed: ${res.data?.error || res.data}`);
    process.exit(1);
  }

  const auth = { user: res.data.user, loggedInAt: new Date().toISOString() };
  if (!fs.existsSync(OPENCLAW_DIR)) fs.mkdirSync(OPENCLAW_DIR, { recursive: true });
  fs.writeFileSync(AUTH_FILE, JSON.stringify(auth, null, 2));
  console.log(`✅  Logged in as ${res.data.user.username}!`);
  console.log("   Run `node sync-to-local.js` to sync your skins.");
}

async function cmdSync() {
  const auth = loadAuth();
  console.log(`🔄  Syncing skins for ${auth.user.username}...`);

  const res = await httpReq("GET", "/api/purchases", null, null);

  if (res.statusCode !== 200) {
    // Try with session cookie approach - for now just check if we got a list
    console.log(`⚠️  Could not fetch purchases. Make sure you're logged in (run --login first).`);
    console.log(`   Response: ${JSON.stringify(res.data).slice(0, 200)}`);
    return;
  }

  const purchases = res.data.purchases || [];
  if (purchases.length === 0) {
    console.log("📦  No skins owned yet. Go buy some at https://shop.claworld.ai !");
    return;
  }

  console.log(`📦  Found ${purchases.length} owned skin(s). Syncing...`);

  const manifest = loadManifest();
  const existing = new Map(manifest.skins.map((s) => [s.skin_id, s]));
  let newCount = 0;
  let updatedCount = 0;

  for (const p of purchases) {
    const skinDir = path.join(SKINS_DIR, p.skin_id);
    const skinFile = path.join(skinDir, "skin.zip");
    const infoFile = path.join(skinDir, "info.json");

    if (!fs.existsSync(skinDir)) fs.mkdirSync(skinDir, { recursive: true });

    // Download skin file if not exists
    if (!fs.existsSync(skinFile)) {
      try {
        await downloadFile(API_BASE + p.download_url, skinFile);
        console.log(`  ⬇️  Downloaded: ${p.name}`);
      } catch (e) {
        console.log(`  ⚠️  Could not download ${p.name} (${e.message})`);
      }
    }

    // Save skin info
    const info = {
      skin_id: p.skin_id,
      name: p.name,
      rarity: p.rarity,
      category: p.category,
      image_url: p.image_url,
      purchased_at: p.purchased_at,
      price_paid: p.price_paid,
      synced_at: new Date().toISOString(),
    };
    fs.writeFileSync(infoFile, JSON.stringify(info, null, 2));

    const isNew = !existing.has(p.skin_id);
    existing.set(p.skin_id, {
      ...info,
      local_path: skinDir,
    });
    if (isNew) newCount++;
    else updatedCount++;
  }

  manifest.skins = Array.from(existing.values());
  manifest.lastSync = new Date().toISOString();
  manifest.total = manifest.skins.length;
  saveManifest(manifest);

  console.log(`\n✅  Sync complete!`);
  console.log(`   Total skins: ${manifest.total}`);
  if (newCount > 0) console.log(`   New: ${newCount}`);
  if (updatedCount > 0) console.log(`   Updated: ${updatedCount}`);
  console.log(`\n📍  Manifest: ${MANIFEST_FILE}`);
}

// ─────────────────────────────────────────
// Main
// ─────────────────────────────────────────

const args = process.argv.slice(2);

if (args[0] === "--login") {
  const email = args[1];
  const password = args[2];
  if (!email || !password) {
    console.error("Usage: node sync-to-local.js --login <email> <password>");
    process.exit(1);
  }
  cmdLogin(email, password).catch(console.error);
} else {
  cmdSync().catch(console.error);
}

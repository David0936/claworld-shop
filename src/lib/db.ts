import fs from "fs";
import path from "path";
import Database from "better-sqlite3";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "shop.db");

export interface DbUser {
  id: string;
  email: string;
  password_hash: string;
  username: string;
  created_at: string;
  avatar_url?: string;
}

export interface DbSkin {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  image_url: string;
  preview_images: string;
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary";
  creator: string;
  tags: string;
  download_url: string;
  file_size: number;
  created_at: string;
  is_active: number;
}

export interface DbPurchase {
  id: string;
  user_id: string;
  skin_id: string;
  price_paid: number;
  purchased_at: string;
}

let _db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (_db) return _db;
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  _db = new Database(DB_PATH);
  _db.pragma("journal_mode = WAL");
  initSchema(_db);
  return _db;
}

function initSchema(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      username TEXT NOT NULL,
      avatar_url TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS skins (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      category TEXT NOT NULL,
      price REAL NOT NULL,
      image_url TEXT,
      preview_images TEXT,
      rarity TEXT DEFAULT 'common',
      creator TEXT,
      tags TEXT,
      download_url TEXT,
      file_size INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      is_active INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS purchases (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      skin_id TEXT NOT NULL,
      price_paid REAL NOT NULL,
      purchased_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (skin_id) REFERENCES skins(id),
      UNIQUE(user_id, skin_id)
    );

    CREATE INDEX IF NOT EXISTS idx_purchases_user ON purchases(user_id);
    CREATE INDEX IF NOT EXISTS idx_purchases_skin ON purchases(skin_id);
    CREATE INDEX IF NOT EXISTS idx_skins_category ON skins(category);
    CREATE INDEX IF NOT EXISTS idx_skins_rarity ON skins(rarity);
  `);

  // Seed demo skins if empty
  const count = (db.prepare("SELECT COUNT(*) as c FROM skins").get() as { c: number }).c;
  if (count === 0) {
    seedDemoSkins(db);
  }
}

function seedDemoSkins(db: Database.Database) {
  const demoSkins: Omit<DbSkin, "created_at" | "is_active">[] = [
    {
      id: "skin-001",
      name: "Cyber Samurai",
      description: "未来赛博朋克武士风格，霓虹蓝配暗红，支持所有角色。",
      category: "Character",
      price: 9.99,
      image_url: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80",
      preview_images: "",
      rarity: "epic",
      creator: "Claworld Team",
      tags: "cyber,punk,samurai,neon",
      download_url: "/skins/cyber-samurai.zip",
      file_size: 2048576,
    },
    {
      id: "skin-002",
      name: "Pixel Forest",
      description: "复古像素森林主题背景，16色经典调色板。",
      category: "Background",
      price: 4.99,
      image_url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&q=80",
      preview_images: "",
      rarity: "common",
      creator: "Claworld Team",
      tags: "pixel,forest,nature,retro",
      download_url: "/skins/pixel-forest.zip",
      file_size: 524288,
    },
    {
      id: "skin-003",
      name: "Neon Dragon",
      description: "传说级东方龙皮肤，炫酷霓虹光效，飞行特效。",
      category: "Character",
      price: 19.99,
      image_url: "https://images.unsplash.com/photo-1577493340887-b7bfff550145?w=400&q=80",
      preview_images: "",
      rarity: "legendary",
      creator: "Claworld Team",
      tags: "dragon,neon,legendary,mythical",
      download_url: "/skins/neon-dragon.zip",
      file_size: 4194304,
    },
    {
      id: "skin-004",
      name: "Arctic Fox",
      description: "北极狐主题皮肤，冰雪特效，冬天氛围感十足。",
      category: "Character",
      price: 7.99,
      image_url: "https://images.unsplash.com/photo-1474524955719-b9f87c50ce47?w=400&q=80",
      preview_images: "",
      rarity: "uncommon",
      creator: "Claworld Team",
      tags: "fox,winter,arctic,snow",
      download_url: "/skins/arctic-fox.zip",
      file_size: 1048576,
    },
    {
      id: "skin-005",
      name: "Midnight Ocean",
      description: "深邃海洋主题背景，深蓝色调，波光粼粼动画效果。",
      category: "Background",
      price: 3.99,
      image_url: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=400&q=80",
      preview_images: "",
      rarity: "common",
      creator: "Claworld Team",
      tags: "ocean,sea,blue,water",
      download_url: "/skins/midnight-ocean.zip",
      file_size: 3145728,
    },
    {
      id: "skin-006",
      name: "Golden Knight",
      description: "金色骑士皮肤，尊贵华丽，持盾冲锋特效。",
      category: "Character",
      price: 14.99,
      image_url: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=400&q=80",
      preview_images: "",
      rarity: "rare",
      creator: "Claworld Team",
      tags: "knight,gold,armor,warrior",
      download_url: "/skins/golden-knight.zip",
      file_size: 3145728,
    },
    {
      id: "skin-007",
      name: "Space Station",
      description: "太空站主题背景，宇航员角色皮肤套装。",
      category: "Bundle",
      price: 24.99,
      image_url: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&q=80",
      preview_images: "",
      rarity: "epic",
      creator: "Claworld Team",
      tags: "space,astronaut,station,scifi",
      download_url: "/skins/space-station.zip",
      file_size: 5242880,
    },
    {
      id: "skin-008",
      name: "Cherry Blossom",
      description: "樱花季限定皮肤，粉嫩梦幻，花瓣飘落特效。",
      category: "Character",
      price: 11.99,
      image_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      preview_images: "",
      rarity: "rare",
      creator: "Claworld Team",
      tags: "sakura,cherry,blossom,spring",
      download_url: "/skins/cherry-blossom.zip",
      file_size: 2097152,
    },
  ];

  const insert = db.prepare(`
    INSERT INTO skins (id, name, description, category, price, image_url, preview_images, rarity, creator, tags, download_url, file_size)
    VALUES (@id, @name, @description, @category, @price, @image_url, @preview_images, @rarity, @creator, @tags, @download_url, @file_size)
  `);

  const insertMany = db.transaction((skins) => {
    for (const skin of skins) insert.run(skin);
  });
  insertMany(demoSkins);
}

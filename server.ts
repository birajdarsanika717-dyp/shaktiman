import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import Database from "better-sqlite3";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("taxbuddy.db");

// Initialize DB
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    role TEXT DEFAULT 'user'
  );

  CREATE TABLE IF NOT EXISTS cas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    specialization TEXT,
    experience INTEGER,
    rating REAL,
    price INTEGER,
    image TEXT
  );

  CREATE TABLE IF NOT EXISTS consultations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    ca_id INTEGER,
    status TEXT DEFAULT 'pending',
    date TEXT,
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(ca_id) REFERENCES cas(id)
  );
`);

// Seed CAs if empty
const caCount = db.prepare("SELECT COUNT(*) as count FROM cas").get() as { count: number };
if (caCount.count === 0) {
  const insertCA = db.prepare("INSERT INTO cas (name, specialization, experience, rating, price, image) VALUES (?, ?, ?, ?, ?, ?)");
  insertCA.run("CA Rajesh Kumar", "Income Tax & GST", 12, 4.9, 499, "https://picsum.photos/seed/ca1/200/200");
  insertCA.run("CA Anjali Sharma", "Corporate Audit", 8, 4.8, 799, "https://picsum.photos/seed/ca2/200/200");
  insertCA.run("CA Vikram Singh", "NRI Taxation", 15, 4.9, 999, "https://picsum.photos/seed/ca3/200/200");
  insertCA.run("CA Priya Mehta", "Startup Compliance", 6, 4.7, 399, "https://picsum.photos/seed/ca4/200/200");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/cas", (req, res) => {
    const cas = db.prepare("SELECT * FROM cas").all();
    res.json(cas);
  });

  app.get("/api/consultations/:userId", (req, res) => {
    const consultations = db.prepare(`
      SELECT c.*, cas.name as ca_name, cas.specialization 
      FROM consultations c 
      JOIN cas ON c.ca_id = cas.id 
      WHERE c.user_id = ?
    `).all(req.params.userId);
    res.json(consultations);
  });

  app.post("/api/book", (req, res) => {
    const { userId, caId, date } = req.body;
    const info = db.prepare("INSERT INTO consultations (user_id, ca_id, date) VALUES (?, ?, ?)").run(userId, caId, date);
    res.json({ success: true, id: info.lastInsertRowid });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { PrismaClient } from "@prisma/client";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const prisma = new PrismaClient();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  app.get("/api/products", async (req, res) => {
    try {
      // In a real scenario, this would fetch from PostgreSQL via Prisma
      // For demo purposes if DB is not connected, we return initial mock data
      // but the structure is ready for Prisma.
      let products = [];
      try {
        products = await prisma.product.findMany({
          include: { category: true, seller: { select: { name: true } } }
        });
      } catch (e) {
        console.warn("Database not connected, using fallback mock data");
        products = [
          {
            id: "1",
            title: "Premium MLBB Account",
            price: 2500000,
            game: "Mobile Legends",
            status: "AVAILABLE",
            image: "https://images.unsplash.com/photo-1542751371-adc38448a05e",
            category: { name: "Accounts" }
          },
          {
            id: "2",
            title: "Genshin AR 60",
            price: 1500000,
            game: "Genshin Impact",
            status: "AVAILABLE",
            image: "https://images.unsplash.com/photo-1624138784614-87fd1b6528f2",
            category: { name: "Accounts" }
          }
        ];
      }
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/categories", async (req, res) => {
    try {
      let categories = [];
      try {
        categories = await prisma.category.findMany();
      } catch (e) {
        categories = [
          { id: "1", name: "Mobile Legends", icon: "⚔️" },
          { id: "2", name: "Free Fire", icon: "🔥" },
          { id: "3", name: "PUBG Mobile", icon: "🍗" }
        ];
      }
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch categories" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});

import { createServer } from "http";
import { storage } from "./storage.js";

export async function registerRoutes(app) {
  // Example API route
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  const httpServer = createServer(app);
  return httpServer;
}



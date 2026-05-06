import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { createExpense, deleteExpense, getExpenses, updateExpense } from "./routes/expenses";
import { handleLogin, handleMe, handleSignup } from "./routes/auth";
import { ensureDbConnection } from "./db";
import { requireAuth } from "./middleware/require-auth";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  app.get("/ready", async (_req, res) => {
    try {
      await ensureDbConnection();
      res.status(200).json({ status: "ready" });
    } catch (err) {
      const message = err instanceof Error ? err.message : "not ready";
      res.status(503).json({ status: "not_ready", message });
    }
  });

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);
  app.post("/api/auth/login", handleLogin);
  app.post("/api/auth/signup", handleSignup);
  app.get("/api/auth/me", handleMe);

  app.get("/api/expenses", requireAuth, getExpenses);
  app.post("/api/expenses", requireAuth, createExpense);
  app.put("/api/expenses/:id", requireAuth, updateExpense);
  app.delete("/api/expenses/:id", requireAuth, deleteExpense);

  return app;
}

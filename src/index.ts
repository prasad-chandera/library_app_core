import dotenv from "dotenv";
dotenv.config({
  path: `.env.${process.env.NODE_ENV || "development"}`,
});

import admin from "firebase-admin";
import db from "./configs/db-connect-mysql";
import app from "./server";
import CONFIG from "./configs/config";

const PORT = CONFIG.appConfig.APP_PORT;

// ── Firebase initialisation ──────────────────────────────────────────────────
function initFirebase(): void {
  if (admin.apps.length === 0) {
    admin.initializeApp({
      credential: admin.credential.applicationDefault(),
    });
    console.log("Firebase Admin initialised.");
  }
}

// ── Startup ──────────────────────────────────────────────────────────────────
async function start(): Promise<void> {
  initFirebase();

  await db.authenticate();
  console.log("Database connected successfully.");

  // TODO: run DB hooks / seeds / streams / crons here

  const server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });

  // ── Graceful shutdown ──────────────────────────────────────────────────────
  const shutdown = (signal: string) => {
    console.log(`\n${signal} received. Shutting down gracefully…`);
    server.close(async () => {
      try {
        await db.close();
        console.log("Database connection closed.");
      } catch {
        // ignore close errors
      }
      console.log("HTTP server closed.");
      process.exit(0);
    });

    // Force exit if graceful shutdown takes too long
    setTimeout(() => {
      console.error("Forced shutdown after timeout.");
      process.exit(1);
    }, 10_000).unref();
  };

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGQUIT", () => shutdown("SIGQUIT"));
}

// ── Unhandled errors ─────────────────────────────────────────────────────────
process.on("uncaughtException", (err: Error) => {
  console.error("Uncaught exception:", err);
  process.exit(1);
});

process.on("unhandledRejection", (reason: unknown) => {
  console.error("Unhandled rejection:", reason);
  process.exit(1);
});

start().catch((err: unknown) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});

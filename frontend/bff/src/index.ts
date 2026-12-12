// src/index.ts (Hono BFF)
import { Hono } from "hono";
import { serveStatic } from "@hono/bun";

const app = new Hono();

// 1. BFF API routes (proxy to Spring Boot, handle auth/sessions, etc.)
app.get("/api/health", (c) => c.json({ status: "ok" }));

// 2. Serve minified React static assets
app.use("/*", serveStatic({ root: "./public" }));

// 3. SPA fallback for React Router
app.get("*", serveStatic({ path: "./public/index.html" }));

export default app;

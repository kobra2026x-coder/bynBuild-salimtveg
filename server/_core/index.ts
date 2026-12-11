import "dotenv/config";
import express from "express";
import { createServer } from "http";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { registerStorageProxy } from "./storageProxy";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { createCorsMiddleware } from "./cors";
import { clearLegacySessionCookie } from "./cookies";
import { fetchPlaylistText } from "./iptv";

async function startServer() {
  const app = express();
  const server = createServer(app);

  app.use(createCorsMiddleware());
  app.use(clearLegacySessionCookie());

  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  registerStorageProxy(app);
  registerOAuthRoutes(app);

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, timestamp: Date.now() });
  });

  app.post("/api/iptv/fetch", async (req, res) => {
    const url = typeof req.body?.url === "string" ? req.body.url : "";
    if (!url.trim()) {
      res.status(400).json({ error: "أدخل رابط قائمة IPTV" });
      return;
    }
    try {
      const content = await fetchPlaylistText(url);
      res.json({ content, fetchedAt: Date.now() });
    } catch (error) {
      const message = error instanceof Error ? error.message : "تعذر جلب القائمة";
      const status = message.includes("غير صالح") || message.includes("رفض") ? 400 : 502;
      res.status(status).json({ error: message });
    }
  });

  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    }),
  );

  const port = parseInt(process.env.PORT || "3000");
  server.listen(port, () => {
    console.log("[api] server listening");
  });
}

startServer().catch(() => {
  console.error("[api] server failed to start");
});

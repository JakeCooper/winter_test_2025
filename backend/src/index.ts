import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";

const app = new Elysia()
  .use(cors())
  .get("/", () => ({ message: "Hello from Elysia!" }))
  .get("/api/health", () => ({ status: "ok", timestamp: new Date().toISOString() }))
  .listen(process.env.PORT || 3001);

console.log(`Server running at http://localhost:${app.server?.port}`);

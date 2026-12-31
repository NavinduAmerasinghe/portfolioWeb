import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

/** Runs api/chat.ts during `npm run dev`. On Vercel it is deployed as a function. */
const localChatApi = (): Plugin => ({
  name: "local-chat-api",
  apply: "serve",
  config(_, { mode }) {
    const key = loadEnv(mode, process.cwd(), "GEMINI_").GEMINI_API_KEY;
    if (key) process.env.GEMINI_API_KEY = key;
  },
  configureServer(server) {
    server.middlewares.use("/api/chat", async (req, res) => {
      try {
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.end();
          return;
        }
        const chunks: Buffer[] = [];
        for await (const chunk of req) chunks.push(chunk as Buffer);

        const { POST } = await server.ssrLoadModule("/api/chat.ts");
        const response: Response = await POST(
          new Request(`http://${req.headers.host}/api/chat`, {
            method: "POST",
            headers: { origin: req.headers.origin ?? "", host: req.headers.host ?? "" },
            body: Buffer.concat(chunks),
          })
        );
        res.statusCode = response.status;
        res.setHeader("Content-Type", "application/json");
        res.end(await response.text());
      } catch (error) {
        console.error(error);
        res.statusCode = 500;
        res.end();
      }
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), localChatApi(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));

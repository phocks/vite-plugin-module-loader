import type { Plugin } from "vite";

interface ModuleLoaderOptions {
  /** The URL path to intercept. Default: '/loader.js' */
  path?: string;
  /** The module entry to inject. Default: '/src/main.ts' */
  entry?: string;
}

export function moduleLoader(options: ModuleLoaderOptions = {}): Plugin {
  const { path = "/loader.js", entry = "/src/main.ts" } = options;

  return {
    name: "vite-plugin-loader",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url !== path) return next();

        const { https, host = "localhost", port = 5173 } = server.config.server;
        const protocol = https ? "https" : "http";
        const origin = `${protocol}://${host}:${port}`;
        const src = `${origin}${entry}`;

        const js = `
const script = Object.assign(document.createElement('script'), {
  type: 'module',
  src: ${JSON.stringify(src)},
  onerror: () => console.error('[loader] Failed to load:', ${JSON.stringify(src)}),
});
document.head.appendChild(script);
`;

        res.setHeader("Content-Type", "application/javascript");
        res.setHeader("Cache-Control", "no-store");
        res.end(js);
      });
    },
  };
}

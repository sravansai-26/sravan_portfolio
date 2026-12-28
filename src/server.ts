import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type AssetsBinding = {
  fetch: (request: Request) => Promise<Response>;
};

type WorkerEnv = {
  ASSETS?: AssetsBinding;
};

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);

      // 1. If static assets binding exists (Cloudflare Workers / Pages), check for static asset
      const assets = (env as WorkerEnv | undefined)?.ASSETS;
      if (assets) {
        let assetResponse = await assets.fetch(request.clone());
        if (assetResponse && assetResponse.status < 400) {
          return assetResponse;
        }

        // Prevent missing hashed assets (CSS/JS/images) from falling through to SSR HTML 404
        // and never allow browsers/CDNs to cache a missing asset response.
        if (url.pathname.startsWith("/assets/")) {
          return new Response("Not Found", {
            status: 404,
            headers: {
              "content-type": "text/plain; charset=utf-8",
              "cache-control": "no-store",
            },
          });
        }

        // Handle directories or extensionless paths (e.g. /models/character_project/viewer/)
        if (url.pathname.endsWith("/")) {
          const indexUrl = new URL(url.pathname + "index.html", request.url);
          assetResponse = await assets.fetch(new Request(indexUrl, request));
          if (assetResponse && assetResponse.status < 400) {
            return assetResponse;
          }
        } else if (!url.pathname.includes(".") && !url.pathname.startsWith("/api/")) {
          const indexUrl = new URL(url.pathname + "/index.html", request.url);
          assetResponse = await assets.fetch(new Request(indexUrl, request));
          if (assetResponse && assetResponse.status < 400) {
            return assetResponse;
          }
        }
      }

      // 2. Otherwise pass to TanStack Start SSR handler
      const handler = await getServerEntry();
      const rawResponse = await handler.fetch(request, env, ctx);
      const response = await normalizeCatastrophicSsrResponse(rawResponse);

      // Ensure HTML responses revalidate so browsers never reference stale hashed CSS/JS after deploy
      const contentType = response.headers.get("content-type") ?? "";
      if (contentType.includes("text/html") && !response.headers.has("cache-control")) {
        const headers = new Headers(response.headers);
        headers.set("cache-control", "no-cache, must-revalidate");
        return new Response(response.body, {
          status: response.status,
          statusText: response.statusText,
          headers,
        });
      }

      return response;
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};

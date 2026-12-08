import { createServer } from "node:http";

import { getConfig } from "./config.mjs";
import { HttpError, toErrorBody } from "./errors.mjs";
import { fetchSolanaWalletIntelligence } from "./solana.mjs";
import { parseLimit, requireSupportedNetwork, requireWalletAddress } from "./validators.mjs";

const config = getConfig();

function writeJson(res, status, payload, corsOrigin) {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "access-control-allow-origin": corsOrigin,
    "access-control-allow-methods": "GET,OPTIONS",
    "access-control-allow-headers": "content-type,x-api-key",
  });
  res.end(JSON.stringify(payload));
}

function requireApiKey(req) {
  if (!config.apiKey) return;
  const provided = req.headers["x-api-key"];
  if (provided !== config.apiKey) {
    throw new HttpError(401, "unauthorized", "Valid API key required.");
  }
}

async function handleWalletLookup(req, res, url) {
  requireApiKey(req);
  const segments = url.pathname.split("/").filter(Boolean);
  const address = requireWalletAddress(segments.at(-1));
  const network = requireSupportedNetwork(url.searchParams.get("network"));
  const limit = parseLimit(url.searchParams.get("limit"), config.maxTransactions);

  if (network !== "solana") {
    throw new HttpError(400, "unsupported_network", "Unsupported network.");
  }

  const intelligence = await fetchSolanaWalletIntelligence({
    rpcUrl: config.solanaRpcUrl,
    timeoutMs: config.requestTimeoutMs,
    address,
    limit,
  });

  writeJson(
    res,
    200,
    {
      ok: true,
      source: {
        network,
        rpcUrl: config.solanaRpcUrl,
      },
      result: intelligence,
    },
    config.allowedOrigin,
  );
}

export async function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  try {
    if (req.method === "OPTIONS") {
      res.writeHead(204, {
        "access-control-allow-origin": config.allowedOrigin,
        "access-control-allow-methods": "GET,OPTIONS",
        "access-control-allow-headers": "content-type,x-api-key",
      });
      res.end();
      return;
    }

    if (req.method !== "GET") {
      throw new HttpError(405, "method_not_allowed", "Only GET is supported.");
    }

    if (url.pathname === "/health") {
      writeJson(
        res,
        200,
        {
          ok: true,
          service: "block-metric-api",
          networkSupport: ["solana"],
        },
        config.allowedOrigin,
      );
      return;
    }

    if (url.pathname === "/api/v1/networks") {
      requireApiKey(req);
      writeJson(
        res,
        200,
        {
          ok: true,
          networks: [
            {
              id: "solana",
              verifiedData: ["balance", "tokenAccounts", "recentTransactions"],
            },
          ],
        },
        config.allowedOrigin,
      );
      return;
    }

    if (url.pathname.startsWith("/api/v1/wallet/")) {
      await handleWalletLookup(req, res, url);
      return;
    }

    throw new HttpError(404, "not_found", "Route not found.");
  } catch (error) {
    const status = error instanceof HttpError ? error.status : 500;
    writeJson(res, status, toErrorBody(error), config.allowedOrigin);
  }
}

const server = createServer((req, res) => {
  handleRequest(req, res);
});

server.listen(config.apiPort, config.apiHost, () => {
  console.log(
    JSON.stringify({
      level: "info",
      message: "block-metric-api started",
      bind: `${config.apiHost}:${config.apiPort}`,
      networkSupport: ["solana"],
    }),
  );
});

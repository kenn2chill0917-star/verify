const DEFAULTS = {
  apiHost: "0.0.0.0",
  apiPort: 8787,
  allowedOrigin: "*",
  solanaRpcUrl: "https://api.mainnet-beta.solana.com",
  requestTimeoutMs: 12000,
  maxTransactions: 50,
};

function parseInteger(raw, fallback) {
  const parsed = Number.parseInt(raw ?? "", 10);
  if (!Number.isFinite(parsed)) return fallback;
  return parsed;
}

export function getConfig() {
  const apiPort = parseInteger(process.env.BLOCK_METRIC_API_PORT, DEFAULTS.apiPort);
  const requestTimeoutMs = parseInteger(
    process.env.BLOCK_METRIC_REQUEST_TIMEOUT_MS,
    DEFAULTS.requestTimeoutMs,
  );
  const maxTransactions = parseInteger(
    process.env.BLOCK_METRIC_MAX_TRANSACTIONS,
    DEFAULTS.maxTransactions,
  );

  return {
    apiHost: process.env.BLOCK_METRIC_API_HOST || DEFAULTS.apiHost,
    apiPort: apiPort > 0 ? apiPort : DEFAULTS.apiPort,
    allowedOrigin: process.env.BLOCK_METRIC_ALLOWED_ORIGIN || DEFAULTS.allowedOrigin,
    apiKey: process.env.BLOCK_METRIC_API_KEY || "",
    solanaRpcUrl: process.env.SOLANA_RPC_URL || DEFAULTS.solanaRpcUrl,
    requestTimeoutMs: requestTimeoutMs > 0 ? requestTimeoutMs : DEFAULTS.requestTimeoutMs,
    maxTransactions: maxTransactions > 0 ? maxTransactions : DEFAULTS.maxTransactions,
  };
}

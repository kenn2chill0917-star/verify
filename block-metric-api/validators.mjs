import { HttpError } from "./errors.mjs";

const BASE58_ADDRESS = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

export function requireSupportedNetwork(network) {
  if (!network) {
    throw new HttpError(400, "missing_network", "Query parameter `network` is required.");
  }
  if (network !== "solana") {
    throw new HttpError(
      400,
      "unsupported_network",
      "Unsupported network. Supported values: solana.",
      { supported: ["solana"] },
    );
  }
  return network;
}

export function requireWalletAddress(address) {
  if (!address) {
    throw new HttpError(400, "missing_address", "Wallet address is required.");
  }
  if (!BASE58_ADDRESS.test(address)) {
    throw new HttpError(400, "invalid_address", "Wallet address is not a valid base58 string.");
  }
  return address;
}

export function parseLimit(rawLimit, maxLimit) {
  if (rawLimit == null || rawLimit === "") return Math.min(20, maxLimit);
  const parsed = Number.parseInt(rawLimit, 10);
  if (!Number.isFinite(parsed)) {
    throw new HttpError(400, "invalid_limit", "Query parameter `limit` must be an integer.");
  }
  if (parsed < 1) {
    throw new HttpError(400, "invalid_limit", "Query parameter `limit` must be at least 1.");
  }
  return Math.min(parsed, maxLimit);
}

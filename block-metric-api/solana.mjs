import { HttpError } from "./errors.mjs";

const TOKEN_PROGRAM_ID = "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA";

async function rpcCall(rpcUrl, timeoutMs, method, params) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(rpcUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: `${Date.now()}-${method}`,
        method,
        params,
      }),
      signal: controller.signal,
    });

    if (response.status === 429) {
      throw new HttpError(429, "upstream_rate_limited", "Upstream Solana RPC rate limited the request.");
    }

    if (!response.ok) {
      throw new HttpError(502, "upstream_http_error", `Upstream Solana RPC HTTP error ${response.status}.`);
    }

    const payload = await response.json();
    if (payload?.error) {
      const message = payload.error.message || "Unknown RPC error";
      if (message.toLowerCase().includes("rate limit")) {
        throw new HttpError(429, "upstream_rate_limited", "Upstream Solana RPC rate limited the request.");
      }
      throw new HttpError(502, "upstream_rpc_error", "Upstream Solana RPC returned an error.", payload.error);
    }
    return payload.result;
  } catch (error) {
    if (error instanceof HttpError) throw error;
    if (error?.name === "AbortError") {
      throw new HttpError(504, "upstream_timeout", "Upstream Solana RPC request timed out.");
    }
    throw new HttpError(502, "upstream_network_error", "Failed to reach Solana RPC endpoint.");
  } finally {
    clearTimeout(timeout);
  }
}

function mapTokenAccounts(parsedTokenAccounts) {
  return parsedTokenAccounts
    .map((item) => item?.account?.data?.parsed?.info)
    .filter(Boolean)
    .map((info) => ({
      mint: info.mint,
      amount: info.tokenAmount?.amount ?? "0",
      decimals: info.tokenAmount?.decimals ?? 0,
      uiAmount: info.tokenAmount?.uiAmountString ?? "0",
    }));
}

export async function fetchSolanaWalletIntelligence({ rpcUrl, timeoutMs, address, limit }) {
  const [balanceResult, tokenAccountsResult, signatureResult] = await Promise.all([
    rpcCall(rpcUrl, timeoutMs, "getBalance", [address, { commitment: "confirmed" }]),
    rpcCall(rpcUrl, timeoutMs, "getTokenAccountsByOwner", [
      address,
      { programId: TOKEN_PROGRAM_ID },
      { encoding: "jsonParsed", commitment: "confirmed" },
    ]),
    rpcCall(rpcUrl, timeoutMs, "getSignaturesForAddress", [address, { limit, commitment: "confirmed" }]),
  ]);

  const lamports = balanceResult?.value ?? 0;
  const balanceSol = lamports / 1_000_000_000;
  const tokenAccounts = mapTokenAccounts(tokenAccountsResult?.value ?? []);
  const recentTransactions = (signatureResult ?? []).map((tx) => ({
    signature: tx.signature,
    slot: tx.slot,
    blockTime: tx.blockTime,
    status: tx.err ? "failed" : "confirmed",
    error: tx.err,
  }));

  return {
    wallet: address,
    network: "solana",
    data: {
      balance: {
        lamports,
        sol: balanceSol,
      },
      tokenAccounts,
      recentTransactions,
    },
    provenance: {
      verifiedOnChain: ["balance", "tokenAccounts", "recentTransactions"],
      estimated: [],
    },
  };
}

import test from "node:test";
import assert from "node:assert/strict";

import { HttpError } from "./errors.mjs";
import { parseLimit, requireSupportedNetwork, requireWalletAddress } from "./validators.mjs";

test("requireSupportedNetwork accepts solana", () => {
  assert.equal(requireSupportedNetwork("solana"), "solana");
});

test("requireSupportedNetwork rejects unsupported network", () => {
  assert.throws(() => requireSupportedNetwork("ethereum"), HttpError);
});

test("requireWalletAddress accepts base58 address", () => {
  assert.equal(
    requireWalletAddress("5WmduHf8Hjsydx8mY5S4GSjEw1jM5ANrL7Q8xFAbjvKu"),
    "5WmduHf8Hjsydx8mY5S4GSjEw1jM5ANrL7Q8xFAbjvKu",
  );
});

test("requireWalletAddress rejects invalid string", () => {
  assert.throws(() => requireWalletAddress("not-an-address"), HttpError);
});

test("parseLimit clamps to max", () => {
  assert.equal(parseLimit("999", 50), 50);
});

test("parseLimit rejects non-number", () => {
  assert.throws(() => parseLimit("abc", 50), HttpError);
});

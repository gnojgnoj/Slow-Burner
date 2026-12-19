/*
 * DATA · where your agent's information comes from.
 * This file fetches the current price of a user‑specified token from CoinGecko,
 * calculates a 15‑minute moving average from the same price feed, and
 * returns the data needed by the method.
 */

import fetch from "node-fetch";

export type Data = {
  token: string;          // e.g. "bitcoin"
  priceUsd: number;       // current price in USD
  ma15: number;           // 15‑minute moving average
  fetchedAt: string;      // ISO timestamp of fetch
};

/**
 * Fetches price data for a token from CoinGecko.
 * @param request – a string like "bitcoin" or "ethereum"
 * @returns Data object with price, moving average and timestamp
 * @throws Error if the token is not found or the API request fails
 */
export async function fetchData(request: string): Promise<Data> {
  const token = request.trim().toLowerCase();
  if (!token) throw new Error("token name missing in request");

  // 1. Current price
  const priceRes = await fetch(
    `https://api.coingecko.com/api/v3/simple/price?ids=${token}&vs_currencies=usd`
  );
  if (!priceRes.ok) {
    throw new Error(`CoinGecko price request failed: ${priceRes.statusText}`);
  }
  const priceJson = await priceRes.json();
  const priceUsd = priceJson[token]?.usd;
  if (typeof priceUsd !== "number") {
    throw new Error(`Token ${token} not found in CoinGecko`);
  }

  // 2. 15‑minute moving average – use the last 15 minutes of market data
  const chartRes = await fetch(
    `https://api.coingecko.com/api/v3/coins/${token}/market_chart?vs_currency=usd&days=1&interval=minute`
  );
  if (!chartRes.ok) {
    throw new Error(`CoinGecko chart request failed: ${chartRes.statusText}`);
  }
  const chartJson = await chartRes.json();
  const prices: [number, number][] = chartJson.prices;
  if (!Array.isArray(prices) || prices.length === 0) {
    throw new Error(`No price data for ${token}`);
  }

  // Take the last 15 entries (≈15 minutes) and compute average
  const recent = prices.slice(-15);
  const sum = recent.reduce((acc, [, p]) => acc + p, 0);
  const ma15 = sum / recent.length;

  return {
    token,
    priceUsd,
    ma15,
    fetchedAt: new Date().toISOString(),
  };
}

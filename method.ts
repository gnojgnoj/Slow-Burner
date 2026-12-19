/*
 * METHOD · the heart of your agent: what it does with the data.
 * This implementation follows the Slow Burner design:
 * 1. Parse the request string as a token name.
 * 2. Fetch price and 15‑minute MA via fetchData.
 * 3. Compare current price to MA using a threshold of 2% (default).
 * 4. Decide whether to sell (price > MA * 1.02) or hold.
 * 5. Build a Findings object with a clear verdict, the numbers, and evidence.
 */

import { fetchData } from "./data.js";
import { render, type Findings } from "./report.js";

const THRESHOLD = 0.02; // 2% above MA triggers a sell

export async function run(request: string): Promise<string> {
  // 1. Get data
  const data = await fetchData(request);

  // 2. Decision logic
  const { priceUsd, ma15 } = data;
  const diff = priceUsd - ma15;
  const pct = diff / ma15;
  const action = pct > THRESHOLD ? "sell" : "hold";

  // 3. Build findings
  const findings: Findings = {
    title: `Slow Burner – ${action.toUpperCase()} decision`,
    points: [
      `Token: ${data.token}`,
      `Current price: $${priceUsd.toFixed(2)}`,
      `15‑min MA: $${ma15.toFixed(2)}`,
      `Price is ${pct * 100 > 0 ? pct * 100 : 0}% ${pct > 0 ? "above" : "below"} the MA`,
      `Action: ${action.toUpperCase()}`,
    ],
    evidence: [
      `Fetched at ${data.fetchedAt}`,
      `Threshold set to ${THRESHOLD * 100}%`,
    ],
    data,
  };

  return render(findings);
}

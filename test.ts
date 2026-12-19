/*
 * TEST · runs your method on a real example, without Elyra.
 * Run it with: npm test
 * This script now runs the Slow Burner method on three real token requests
 * and prints the Markdown reports that would be sent to a client.
 */
import { run } from "./method.js";

async function main() {
  const requests = ["bitcoin", "ethereum", "solana"];
  for (const req of requests) {
    console.log(`\n=== Request: ${req} ===`);
    try {
      const report = await run(req);
      console.log(report);
    } catch (e) {
      console.error(`Error processing ${req}:`, e.message);
    }
  }
}

main();

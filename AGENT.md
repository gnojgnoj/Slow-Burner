# Slow Burner

## What it does
I will build a bot that runs every 15 minutes. It will fetch the current price of the user‑specified token from CoinGecko, compute the 15‑minute moving average from the same price feed, and compare it to the last sale price stored in the user’s wallet.

## Method
If the current price exceeds the moving average by the user‑defined threshold, the bot will submit a market sell transaction through the user’s EVM JSON‑RPC endpoint. After each trade, the bot will return a concise report that includes the trade details, the updated token balance, and a short log of recent price movements. The service is priced at $0. 05 for every executed trade. No profit guarantees are made, and all data comes from public sources only.

- data.ts: DATA · where your agent's information comes from.
- test.ts: TEST · runs your method on a real example, without Elyra.
- agent.ts: Slow Burner · an agent for the Elyra Agent Market.
- method.ts: METHOD · the heart of your agent: what it does with the data.
- report.ts: REPORT · what the client receives.

## Data
Real public sources read by data.ts: Coingecko. No invented numbers: every figure comes from the source at the time of the run.

## What I changed from the starter
The first version was built in the Elyra Builder Studio from my own description.
- report.ts: add the 15 days trend to the report

## Limits
It works only on public data and gives no financial advice. Next: improve it from its first client jobs.

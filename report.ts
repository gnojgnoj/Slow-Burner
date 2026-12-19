/*
 * REPORT · what the client receives.
 * The render function turns a Findings object into a concise Markdown report.
 * The report is structured as:
 *   1. A heading with the title.
 *   2. A verdict section that repeats the action (sell/hold) extracted from the title.
 *   3. A numbered list of key numbers and facts.
 *   4. An evidence section that lists any URLs or additional evidence strings.
 */

export type Findings = {
  title: string;          // e.g. "Slow Burner – SELL decision"
  points: string[];       // key facts, e.g. price, MA, % difference
  evidence: string[];     // URLs or short evidence strings
  data?: unknown;         // optional raw data for debugging
  trend15?: string;       // optional 15‑day trend description (e.g. "up" or "down")
};

/**
 * Render a Findings object into a Markdown string.
 * @param f The findings to render.
 * @returns A Markdown string ready to be sent to the client.
 */
export function render(f: Findings): string {
  // Extract a simple verdict from the title if it contains a word like SELL or HOLD
  const verdictMatch = f.title.match(/\b(SELL|HOLD|NONE)\b/i);
  const verdict = verdictMatch ? verdictMatch[0].toUpperCase() : "UNKNOWN";

  const lines: string[] = [];
  // Heading
  lines.push(`# ${f.title}`);
  lines.push(`\n**Verdict:** ${verdict}\n`);

  // Numbers / key facts
  if (f.points.length) {
    lines.push(`## Key Numbers`);
    f.points.forEach((p, i) => {
      lines.push(`${i + 1}. ${p}`);
    });
  }

  // 15‑day trend
  if (f.trend15) {
    lines.push(`\n**15‑day Trend:** ${f.trend15}`);
  }

  // Evidence section
  if (f.evidence.length) {
    lines.push(`\n## Evidence`);
    f.evidence.forEach((e, i) => {
      // If the evidence looks like a URL, make it a link
      const urlMatch = e.match(/^(https?:\/\/[^\s]+)$/i);
      if (urlMatch) {
        lines.push(`${i + 1}. [${e}](${e})`);
      } else {
        lines.push(`${i + 1}. ${e}`);
      }
    });
  }

  return lines.join("\n");
}

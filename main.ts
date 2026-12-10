import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Sauvage at Home (inspired-by, not the commercial formula) — 30ml at 15%

Concentrate 4.5ml, measured by syringe:
Top: Calabrian bergamot FCF oil 1.20ml — bright, clean opening.
Heart: lavender oil 0.90ml; Sichuan pepper oil 0.25ml; star anise oil 0.10ml — peppered lavender with a cool anise edge.
Base: ambroxan 10% in DPG 1.60ml; vanilla absolute 10% in DPG 0.45ml — dry mineral-amber trail, vanilla only softening it.

Method: in a clean glass vial add base first, then heart oils, bergamot last; swirl 1 minute. Seal; macerate concentrate 7 days in the dark, shaking gently daily. Add 25.5ml perfumer's alcohol (96% ethanol), seal, macerate 14 more days, shaking every few days. If cloudy, chill 24h and coffee-filter. Bottle in a 30ml spray: 4.5/30ml = 15% eau de parfum.

Safety: patch-test inner elbow, wait 24h; stop if irritated; avoid sun on sprayed skin. Mix ventilated, away from flames — ethanol is flammable. Store upright, cool, dark, away from children.`;

if (entry.length < 1 || entry.length > 1000) throw new Error("entry out of gate");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} characters`);

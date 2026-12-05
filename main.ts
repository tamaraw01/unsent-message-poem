import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `
Tuesday noon, sweeping behind the radiator,
my broom knocks loose the spare brass key
you wedged beneath the baseboard lip
the winter we first bled the pipes.

I open our thread to your final note,
five dry words from last October:
"Back Thursday—grab whole beans?"
still perched above the empty field.

I type, "Found the radiator key.
The branch along the alley wall
set four hard figs—you said it wouldn't,"
and feel noon sunlight on my neck.

A tap would put the morning in your pocket.
Instead I hold delete until
the figs, the key, the Tuesday go,
and drop the cold brass in the coffee tin.
`.trim() + "\n";

function main(): void {
  process.umask(0o022);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true, mode: 0o755 });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, POEM, { encoding: "utf8", mode: 0o644 });
  chmodSync(outputPath, 0o644);
}

main();

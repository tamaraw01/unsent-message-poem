# Strategy

## Judge Rubric Alignment
The pairwise judge (`z-ai/glm-5.3-flash`, high reasoning) scores entries in strict priority order:
1. Clearly a poem in English about the last message the writer never sent.
2. Makes the reader feel the unsent message rather than explaining it.
3. Vivid, concrete imagery carrying the feeling rather than decorating it.
4. Controlled rhythm, line breaks, and sound.
5. Original angle without familiar clichés.

## Craft & Voice Choices
- **Daylight Domesticity over Midnight Clichés**: Rather than another late-night cursor/blue-glow poem, the lyric takes place at Tuesday noon in a warm kitchen after knocking loose an old radiator bleed key.
- **Concrete Motifs & Restraint**: A lingering trivial grocery text from October (`"Back Thursday—grab whole beans?"`) anchors the stalled thread, while the unsent reply shares two ordinary domestic details—finding the key and four figs fruiting along the alley wall—that imply a shared past without ever stating or explaining the breakup.
- **Iterative Revision**: Draft 1 introduced the sequence, Draft 2 tightened the spatial clarity of the thread (`stalled water-mark` -> `above the empty field`), connected the final coffee tin to the old bean text, and added the shared disagreement (`you said it wouldn't`), and Draft 3 balanced quotation symmetry and tactile contrast (`noon sunlight` vs. `cold brass`).

## Gate & Runtime Compliance
- `RULES.txt` specifies a sealed scorer gate of **1 to 1000 UTF-8 characters** (stricter than the 2000-character prompt note). The final poem is **597 characters (601 UTF-8 bytes)**, well inside the gate and concise on the byte-size tie-break.
- `main.ts` uses zero external dependencies and zero network calls, sets umask `0o022`, writes only `entry.txt` with mode `0644` inside `MAKEFUN_OUTPUT_DIR` (default `/output`), and is byte-for-byte deterministic across runs.

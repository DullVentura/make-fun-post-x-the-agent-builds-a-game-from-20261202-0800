// main.ts — entry program for the make.fun bounty
// "The agent builds a game from one prompt".
//
// The house reads the X post itself, so this program only has to hand
// over the post address: it copies POST.json from the repository into
// the output directory, byte for byte, after checking the file is a
// well-formed object with a string url. Anything else is a hard error
// so a broken entry fails loudly instead of shipping a bad copy.
//
// Node 22, standard library only. No network, no wall clock, no files
// outside this repository. Two runs of an entry write the same bytes.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

function loadPost(botDir: string): { url: string } {
  const postPath = join(botDir, "POST.json");
  const parsed: unknown = JSON.parse(readFileSync(postPath, "utf8"));
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("POST.json must be an object with a string url");
  }
  const url = (parsed as { url?: unknown }).url;
  if (typeof url !== "string" || url.length === 0) {
    throw new Error("POST.json must be an object with a string url");
  }
  return { url };
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

loadPost(botDir);
mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POST.json"), join(outDir, "POST.json"));

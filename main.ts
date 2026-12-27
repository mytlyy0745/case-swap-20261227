import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir)[0];
const data = readFileSync(join(inputDir, name));

for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  if ((byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122)) {
    data[i] = byte ^ 32;
  }
}

writeFileSync(join(outputDir, name.slice(0, -3) + ".out"), data);

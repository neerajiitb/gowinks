import { createHash, randomUUID } from "node:crypto";
import { readFile, rename, rm, writeFile } from "node:fs/promises";
import http from "node:http";
import { fileURLToPath } from "node:url";

// Fontshare permits self-hosting on the store. Keep the font binary out of the source repository.
const destination = fileURLToPath(new URL("../public/fonts/chillax-variable.woff2", import.meta.url));
const expected = "4554fa2df4959226daea1f25a22cd54a7e5d2539e59769d0071547713d416106";
const source = "https://cdn.fontshare.com/wf/ZYDQ23QUC5RIWZP2XNQDB6EQIKJAJRWI/OQWULF7QT4HTMBH6W3XY6DESOSZLWT3L/7L7IIHAKMJC3Z2MTNHMMKSRMMTKZN4OJ.woff2";
const digest = (data) => createHash("sha256").update(data).digest("hex");

async function prepareFont() {
  try {
    if (digest(await readFile(destination)) === expected) return;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  http.setGlobalProxyFromEnv?.();
  const response = await fetch(source, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error("Fontshare download failed: " + response.status);
  const data = Buffer.from(await response.arrayBuffer());
  if (digest(data) !== expected) throw new Error("Chillax does not match the supplied webfont.");
  const temporary = destination + "." + randomUUID();
  try {
    await writeFile(temporary, data);
    await rename(temporary, destination);
  } finally {
    await rm(temporary, { force: true });
  }
}

await prepareFont();

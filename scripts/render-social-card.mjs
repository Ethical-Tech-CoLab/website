// Capture a page of the static export as a social preview image.
//
// The Annual Review's social card is drawn as a route
// (/print/year-in-review-2026/social-card) so it is built from the same
// content module, fonts and previews as the review itself. This script serves
// out/ and screenshots that route at exactly 1200x630 with headless Chrome.
//
// Like render:books, this is a local, one-off step: the PNG is committed, so
// the deploy needs no browser.
//
// Usage (after `npm run build`):
//   npm run render:social
//   npm run render:social -- <route> <public/path.png>
//
// Chrome is found at CHROME_PATH, defaulting to the macOS install as
// render-report-books.mjs does.

import { spawn } from "node:child_process";
import { createReadStream } from "node:fs";
import { access, mkdir, rm, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const outDir = join(root, "out");

const [route = "/print/year-in-review-2026/social-card/", target =
  "public/publications/year-in-review-2026/social-preview.png"] =
  process.argv.slice(2);

const CHROME =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

/** Serve out/, accepting the production "/website" base path. */
function serve(dir) {
  return new Promise((resolve) => {
    const server = createServer(async (req, res) => {
      const url = decodeURIComponent((req.url ?? "/").split("?")[0]).replace(
        /^\/website(?=\/|$)/,
        "",
      );
      let path = join(dir, url);
      if ((await exists(path)) && (await stat(path)).isDirectory()) {
        path = join(path, "index.html");
      } else if (!(await exists(path)) && (await exists(`${path}.html`))) {
        path = `${path}.html`;
      }
      if (!(await exists(path))) {
        res.writeHead(404).end("not found");
        return;
      }
      const ext = path.slice(path.lastIndexOf("."));
      res.writeHead(200, { "content-type": MIME[ext] ?? "application/octet-stream" });
      createReadStream(path).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

function screenshot(url, outPath, userDataDir) {
  const args = [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    // Holds the home page's carousel on its first slide, so every capture of
    // /print/social-card shows the same one.
    "--force-prefers-reduced-motion",
    "--window-size=1200,630",
    // Long enough for the home page's entrance fade to finish.
    "--virtual-time-budget=30000",
    `--user-data-dir=${userDataDir}`,
    `--screenshot=${outPath}`,
    url,
  ];
  // Chrome refuses to start sandboxed as root, which is how containers run.
  if (process.getuid?.() === 0) args.unshift("--no-sandbox");

  return new Promise((resolve, reject) => {
    const child = spawn(CHROME, args, { stdio: "ignore" });
    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      reject(new Error(`timed out capturing ${url}`));
    }, 90_000);
    child.on("error", reject);
    child.on("exit", (code) => {
      clearTimeout(timer);
      if (code === 0) resolve();
      else reject(new Error(`Chrome exited ${code}`));
    });
  });
}

async function main() {
  if (!(await exists(outDir))) throw new Error("no out/ — run `npm run build` first");
  if (!(await exists(CHROME))) throw new Error(`Chrome not found at ${CHROME} (set CHROME_PATH)`);

  const outPath = join(root, target);
  await mkdir(dirname(outPath), { recursive: true });

  const server = await serve(outDir);
  const { port } = server.address();
  const url = `http://127.0.0.1:${port}/website${route}`;
  const userDataDir = join(tmpdir(), `etc-social-${process.pid}`);
  try {
    console.log(`▸ capturing ${url}`);
    await screenshot(url, outPath, userDataDir);
  } finally {
    server.close();
    await rm(userDataDir, { recursive: true, force: true }).catch(() => {});
  }
  console.log(`✓ ${target}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

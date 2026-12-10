import sitemap from "../src/app/sitemap";

const HOST = "je4ndev.com";
const KEY = "je4ndev-indexnow-9f4c2a8e7b1d6035";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const urlList = sitemap().map((entry) => entry.url);
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  if (dryRun) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "content-type": "application/json; charset=utf-8",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15_000),
  });

  const body = await response.text().catch(() => "");
  console.log(`IndexNow status: ${response.status} ${response.statusText} (${urlList.length} URLs)`);
  if (body.trim()) {
    console.log(body.trim());
  }
  if (!response.ok) {
    process.exitCode = 1;
  }
}

void main();

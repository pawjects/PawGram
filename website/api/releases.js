const GITHUB_RELEASES_URL =
  "https://api.github.com/repos/pawjects/PawGram/releases?per_page=15";
const CACHE_TTL_MS = 10 * 60 * 1000;

let cachedPayload = null;
let cachedAt = 0;

module.exports = async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const now = Date.now();
  if (cachedPayload && now - cachedAt < CACHE_TTL_MS) {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader(
      "Cache-Control",
      "public, max-age=60, s-maxage=600, stale-while-revalidate=1800",
    );
    res.setHeader("X-Cache", "HIT");
    return res.status(200).json(cachedPayload);
  }

  try {
    const headers = {
      Accept: "application/vnd.github+json",
      "User-Agent": "PawGram-Website/1.0",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const upstream = await fetch(GITHUB_RELEASES_URL, { headers });
    if (!upstream.ok) {
      throw new Error(`GitHub API HTTP ${upstream.status}`);
    }

    const data = await upstream.json();
    if (!Array.isArray(data)) {
      throw new Error("Unexpected GitHub API payload");
    }

    cachedPayload = data;
    cachedAt = now;

    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader(
      "Cache-Control",
      "public, max-age=60, s-maxage=600, stale-while-revalidate=1800",
    );
    res.setHeader("X-Cache", "MISS");
    return res.status(200).json(data);
  } catch (err) {
    if (cachedPayload) {
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=30, s-maxage=120");
      res.setHeader("X-Cache", "STALE");
      return res.status(200).json(cachedPayload);
    }

    return res.status(502).json({
      error: "Failed to fetch GitHub releases",
      detail: err && err.message ? err.message : "Upstream error",
    });
  }
};

const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.static("."));

// Section → search query mapping (Equity-centric & Long-term Resilient Keywords)
const { SECTION_QUERIES } = require("./query");

// Build Google News RSS URL
function buildRssUrl(sectionKeywords, mode) {
  let qString = "";
  if (Array.isArray(sectionKeywords)) {
    // Join multiple keywords with OR logic. Relax strict quotes for phrases to massively increase semantic yield.
    qString = sectionKeywords.map(k => k.includes(" ") ? `(${k})` : `"${k}"`).join(" OR ");
  } else {
    // For a manual search, just use the raw query directly
    qString = sectionKeywords;
  }
  const q = encodeURIComponent(qString);

  const hl = mode === "IND" ? "en-IN" : "en-US";
  const gl = mode === "IND" ? "IN" : "US";
  const ceid = mode === "IND" ? "IN:en" : "US:en";

  return `https://news.google.com/rss/search?q=${q}&hl=${hl}&gl=${gl}&ceid=${ceid}`;
}

// Parse RSS XML manually
function parseRss(xml) {
  const items = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match;
  while ((match = itemRegex.exec(xml)) !== null) {
    const block = match[1];
    const get = (tag) => {
      const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\/${tag}>`));
      return m ? m[1].trim() : "";
    };

    const title = get("title").replace(/<!\[CDATA\[|\]\]>/g, "").trim();
    const link = get("link").trim() || (block.match(/href="([^"]+)"/) || [])[1] || "";
    const pubDateStr = get("pubDate");
    const source = get("source").replace(/<!\[CDATA\[|\]\]>/g, "").trim();

    if (title && link) {
      const pubDate = new Date(pubDateStr);
      items.push({
        title,
        link,
        pubDate,
        source,
        ago: timeAgo(pubDate),
        timestamp: pubDate.getTime()
      });
    }
  }
  return items;
}

function timeAgo(date) {
  if (!date || isNaN(date.getTime())) return "";
  const diff = Date.now() - date.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

// Utility: Chunk array into smaller arrays
function chunkArray(array, size) {
  const chunked = [];
  let index = 0;
  while (index < array.length) {
    chunked.push(array.slice(index, size + index));
    index += size;
  }
  return chunked;
}

// Global rate limiting variables
let globalRequestDelay = 100;

// Main news endpoint
app.get("/api/news", async (req, res) => {
  const { section = "Headlines", mode = "IND", q } = req.query;

  try {
    let items = [];
    let finalQuery = "";

    if (q) {
      // Manual Search remains a single fetch
      const url = buildRssUrl(q, mode);
      const response = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" }, timeout: 10000 });
      if (response.ok) {
        const xml = await response.text();
        items = parseRss(xml);
      }
    } else {
      // Expanded Section Fetch: Parallel Aggregation with Keyword Chunking
      const keywords = (SECTION_QUERIES[mode] || SECTION_QUERIES["IND"])[section] || ["stock market"];

      // To respect URL length limits and fetch aggressively but efficiently, 
      // chunk the ~50+ keywords into groups of 5 keywords per query.
      const keywordChunks = chunkArray(keywords, 3);
      // Limit to max 20 parallel requests (up to 100 keywords total per fetch)
      const topChunks = keywordChunks.slice(0, 35);

      console.log(`[${mode}] Starting Multi-fetch for ${section} (${topChunks.length} parallel requests, ~${keywords.length} keywords total)`);

      // Map chunks to individual fetch promises
      const fetchPromises = topChunks.map((chunk, i) => {
        const url = buildRssUrl(chunk, mode);
        return new Promise(resolve => {
          setTimeout(() => {
            fetch(url, { headers: { "User-Agent": "Mozilla/5.0" }, timeout: 15000 })
              .then(r => r.ok ? r.text() : null)
              .then(xml => xml ? parseRss(xml) : [])
              .then(resolve)
              .catch(e => {
                console.error(`Fetch failed for chunk ${i}: ${e.message}`);
                resolve([]);
              });
          }, i * globalRequestDelay); // Slight staggered delay
        });
      });

            // Run up to max parallel queries
      const results = await Promise.allSettled(fetchPromises);

      // Round-robin merge for perfect topical diversity
      // Each chunk retrieves different keywords. If we just bulk sort by recency, 
      // high-volume sectors drown out low-volume ones. 
      const chunkArrays = [];
      results.forEach(result => {
        if (result.status === 'fulfilled' && result.value && result.value.length > 0) {
          // Sort this specific chunk by recency first
          const sortedChunk = result.value.sort((a, b) => b.timestamp - a.timestamp);
          chunkArrays.push(sortedChunk);
        }
      });

      // Interleave one article from each chunk sequentially
      let itemsLeft = true;
      while (itemsLeft) {
        itemsLeft = false;
        for (let i = 0; i < chunkArrays.length; i++) {
          if (chunkArrays[i].length > 0) {
            items.push(chunkArrays[i].shift()); // take the top most recent item from this topic
            itemsLeft = true; // Still have items to process
          }
        }
      }
    }

    // 1. Deduplication (Strict cross-query dedupe)
    const seenUrls = new Set();
    const seenTitles = new Set();
    const uniqueItems = items.filter(item => {
      const lowTitle = item.title.toLowerCase().trim();
      if (seenUrls.has(item.link)) return false;
      if (seenTitles.has(lowTitle)) return false;
      seenUrls.add(item.link);
      seenTitles.add(lowTitle);
      return true;
    });

    // 2. We use the perfectly interleaved round-robin order to guarantee topical diversity.
    // 3. Limit result set to top 150 items for performance
    const topResults = uniqueItems.slice(0, 150);

    // 4. Final Recency Sort: We sort this guaranteed-diverse batch chronologically
    // so the reader always sees the absolute newest news first within the diverse selection.
    const finalResults = topResults.sort((a, b) => b.timestamp - a.timestamp);

    console.log(`[${mode}] ${section} process complete: ${finalResults.length} unique articles found.`);

    res.json({
      items: finalResults,
      queryCount: q ? 1 : Math.min(20, chunkArray((SECTION_QUERIES[mode] || SECTION_QUERIES["IND"])[section] || [], 5).length),
      mode
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error", details: err.message });
  }
});

const path = require('path');

// Serve index.html for all non-API routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});
// Vercel Serverless Export
module.exports = app;

// Listen locally if not in Vercel environment
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`\n✅ EquityLens Backend running at http://localhost:${PORT}`);
  });
}





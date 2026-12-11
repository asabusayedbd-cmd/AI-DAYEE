export interface WebSearchSource {
  id: number;
  title: string;
  url: string;
  domain: string;
  snippet?: string;
  publishedAt?: string;
  sourceType?: "web" | "news" | "scholar" | "encyclopedia";
}

export interface LiveWebSearchResult {
  queries: string[];
  sources: WebSearchSource[];
  contextMarkdown: string;
  durationSeconds: number;
}

const REQUEST_HEADERS = {
  "User-Agent": "Mozilla/5.0 (compatible; TheAIDaeeResearch/1.0)",
  Accept: "application/json, application/rss+xml, application/xml, text/xml, */*",
};

function stripHtml(input: string): string {
  return input
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractDomain(rawUrl: string): string {
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, "");
  } catch {
    return "web";
  }
}

const STOP_WORDS = new Set([
  "and", "or", "the", "a", "an", "of", "in", "on", "to", "for", "with", "about", "what", "is",
  "are", "was", "were", "how", "why", "when", "where", "who", "please", "explain", "tell", "me",
  "can", "you", "give", "latest", "current", "recent", "opinion", "reflection", "perspective", "view",
  "ও", "এবং", "কী", "কি", "কেন", "কিভাবে", "কীভাবে", "সম্পর্কে", "নিয়ে", "নিয়ে", "বলুন",
  "জানান", "ব্যাখ্যা", "করুন", "আমাকে", "হল", "হলো", "হয়", "হয়", "এর", "থেকে", "জন্য",
]);

export function buildSearchQuery(rawPrompt: string): string {
  const cleaned = rawPrompt
    .replace(/\[💡[^\]]+\]:?/g, "")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[?!।,;:()"'“”‘’]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) return "";

  const tokens = cleaned.split(" ").filter(Boolean);
  if (tokens.length <= 6) {
    return cleaned.slice(0, 120);
  }

  const meaningful = tokens.filter((t) => !STOP_WORDS.has(t.toLowerCase()));
  const selected = (meaningful.length >= 2 ? meaningful : tokens).slice(0, 6);
  return selected.join(" ").slice(0, 120).trim();
}

async function fetchWikipediaSources(
  query: string,
  wikiHost: string
): Promise<Omit<WebSearchSource, "id">[]> {
  try {
    const url = `https://${wikiHost}/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
      query
    )}&format=json&utf8=1&srlimit=3`;
    const res = await fetch(url, {
      headers: REQUEST_HEADERS,
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return [];
    const data = (await res.json()) as {
      query?: { search?: Array<{ title?: string; snippet?: string }> };
    };
    const hits = data?.query?.search || [];
    return hits
      .filter((h) => h.title)
      .map((h) => {
        const title = String(h.title);
        const pageUrl = `https://${wikiHost}/wiki/${encodeURIComponent(
          title.replace(/ /g, "_")
        )}`;
        return {
          title,
          url: pageUrl,
          domain: wikiHost,
          snippet: stripHtml(String(h.snippet || "")).slice(0, 220),
          sourceType: "encyclopedia" as const,
        };
      });
  } catch {
    return [];
  }
}

async function fetchGoogleNewsRss(
  query: string,
  lang: string
): Promise<Omit<WebSearchSource, "id">[]> {
  try {
    const isBn = lang === "bn" || /[\u0980-\u09FF]/.test(query);
    const isAr = lang === "ar" || /[\u0600-\u06FF]/.test(query);
    const localeParams = isBn
      ? "hl=bn&gl=BD&ceid=BD:bn"
      : isAr
      ? "hl=ar&gl=SA&ceid=SA:ar"
      : "hl=en-US&gl=US&ceid=US:en";
    const rssUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(
      query
    )}&${localeParams}`;
    const res = await fetch(rssUrl, {
      headers: REQUEST_HEADERS,
      signal: AbortSignal.timeout(3200),
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 4);

    return items
      .map((m) => {
        const block = m[1];
        const titleMatch = block.match(/<title>([\s\S]*?)<\/title>/);
        const linkMatch = block.match(/<link>([\s\S]*?)<\/link>/);
        const pubMatch = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/);
        const sourceMatch = block.match(/<source(?:\s+url="([^"]*)")?[^>]*>([\s\S]*?)<\/source>/);
        const descMatch = block.match(/<description>([\s\S]*?)<\/description>/);

        const title = stripHtml(titleMatch?.[1] || "");
        const link = (linkMatch?.[1] || "").trim();
        const sourceUrl = sourceMatch?.[1]?.trim();
        const sourceName = stripHtml(sourceMatch?.[2] || "");
        const domain = sourceUrl
          ? extractDomain(sourceUrl)
          : sourceName || extractDomain(link);
        const snippet = stripHtml(descMatch?.[1] || "").slice(0, 200);
        const publishedAt = pubMatch?.[1] ? pubMatch[1].trim().slice(0, 16) : undefined;

        return {
          title,
          url: link,
          domain,
          snippet: snippet && snippet !== title ? snippet : sourceName || undefined,
          publishedAt,
          sourceType: "news" as const,
        };
      })
      .filter((item) => item.title && item.url);
  } catch {
    return [];
  }
}

async function fetchOpenAlexSources(
  query: string
): Promise<Omit<WebSearchSource, "id">[]> {
  try {
    const url = `https://api.openalex.org/works?search=${encodeURIComponent(
      query
    )}&per-page=3&select=id,title,doi,publication_year,primary_location`;
    const res = await fetch(url, {
      headers: REQUEST_HEADERS,
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return [];
    const data = (await res.json()) as {
      results?: Array<{
        id?: string;
        title?: string;
        doi?: string;
        publication_year?: number;
        primary_location?: { source?: { display_name?: string } };
      }>;
    };
    return (data.results || [])
      .filter((w) => w.title && (w.doi || w.id))
      .map((w) => {
        const targetUrl = String(w.doi || w.id);
        const journal = w.primary_location?.source?.display_name;
        return {
          title: String(w.title),
          url: targetUrl,
          domain: extractDomain(targetUrl),
          snippet: [journal, w.publication_year ? `(${w.publication_year})` : ""]
            .filter(Boolean)
            .join(" "),
          publishedAt: w.publication_year ? String(w.publication_year) : undefined,
          sourceType: "scholar" as const,
        };
      });
  } catch {
    return [];
  }
}

async function fetchDuckDuckGoInstant(
  query: string
): Promise<Omit<WebSearchSource, "id">[]> {
  try {
    const url = `https://api.duckduckgo.com/?q=${encodeURIComponent(
      query
    )}&format=json&no_html=1&skip_disambig=1`;
    const res = await fetch(url, {
      headers: REQUEST_HEADERS,
      signal: AbortSignal.timeout(2500),
    });
    if (!res.ok) return [];
    const data = (await res.json()) as {
      Heading?: string;
      AbstractText?: string;
      AbstractURL?: string;
      RelatedTopics?: Array<{ Text?: string; FirstURL?: string }>;
    };
    const items: Omit<WebSearchSource, "id">[] = [];
    if (data.AbstractText && data.AbstractURL) {
      items.push({
        title: data.Heading || query,
        url: data.AbstractURL,
        domain: extractDomain(data.AbstractURL),
        snippet: data.AbstractText.slice(0, 220),
        sourceType: "web",
      });
    }
    for (const rt of (data.RelatedTopics || []).slice(0, 2)) {
      if (rt.FirstURL && rt.Text) {
        items.push({
          title: rt.Text.split(" - ")[0].slice(0, 100),
          url: rt.FirstURL,
          domain: extractDomain(rt.FirstURL),
          snippet: rt.Text.slice(0, 200),
          sourceType: "web",
        });
      }
    }
    return items;
  } catch {
    return [];
  }
}

export async function performLiveWebSearch(
  rawPrompt: string,
  language: string = "bn"
): Promise<LiveWebSearchResult> {
  const start = Date.now();
  const primaryQuery = buildSearchQuery(rawPrompt);
  if (!primaryQuery) {
    return { queries: [], sources: [], contextMarkdown: "", durationSeconds: 0.2 };
  }

  const hasBengali = /[\u0980-\u09FF]/.test(primaryQuery);
  const hasArabic = /[\u0600-\u06FF]/.test(primaryQuery);

  const tasks: Promise<Omit<WebSearchSource, "id">[]>[] = [
    fetchGoogleNewsRss(primaryQuery, language),
    fetchWikipediaSources(primaryQuery, "en.wikipedia.org"),
    fetchOpenAlexSources(primaryQuery),
    fetchDuckDuckGoInstant(primaryQuery),
  ];

  if (hasBengali || language === "bn") {
    tasks.push(fetchWikipediaSources(primaryQuery, "bn.wikipedia.org"));
  } else if (hasArabic || language === "ar") {
    tasks.push(fetchWikipediaSources(primaryQuery, "ar.wikipedia.org"));
  }

  const settled = await Promise.allSettled(tasks);
  const rawList: Omit<WebSearchSource, "id">[] = [];
  for (const res of settled) {
    if (res.status === "fulfilled" && Array.isArray(res.value)) {
      rawList.push(...res.value);
    }
  }

  // Deduplicate by URL and normalized title, prioritize diverse domains up to 8 sources
  const seenUrls = new Set<string>();
  const seenTitles = new Set<string>();
  const uniqueSources: WebSearchSource[] = [];

  for (const item of rawList) {
    const normUrl = item.url.trim().toLowerCase();
    const normTitle = item.title.trim().toLowerCase().slice(0, 60);
    if (!normUrl || !normTitle || seenUrls.has(normUrl) || seenTitles.has(normTitle)) {
      continue;
    }
    seenUrls.add(normUrl);
    seenTitles.add(normTitle);
    uniqueSources.push({
      ...item,
      id: uniqueSources.length + 1,
    });
    if (uniqueSources.length >= 8) break;
  }

  const durationSeconds = Math.max(
    0.3,
    Number(((Date.now() - start) / 1000).toFixed(1))
  );

  const queries = [primaryQuery];
  const contextLines = uniqueSources.map((s) => {
    const meta = [s.domain, s.publishedAt].filter(Boolean).join(" · ");
    return `[${s.id}] ${s.title} (${meta})\nURL: ${s.url}${
      s.snippet ? `\nSummary: ${s.snippet}` : ""
    }`;
  });

  const contextMarkdown =
    uniqueSources.length > 0
      ? `[🌐 LIVE WEB SEARCH RESULTS — Retrieved ${new Date().toISOString().slice(0, 10)}]\nUse these verified live web results where relevant to anchor current facts, dates, studies, and real-world events. Cite sources inline as [1], [2], etc. ONLY reference URLs listed below; combine them seamlessly with Living Prophetic Hikmah and Qur'an/Sunnah evidence.\n\n${contextLines.join(
          "\n\n"
        )}`
      : "";

  return {
    queries,
    sources: uniqueSources,
    contextMarkdown,
    durationSeconds,
  };
}

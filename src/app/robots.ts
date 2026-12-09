import { getSiteUrl } from "@/lib/site";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/**
 * Search + AI crawlers — ChatGPT (OpenAI) and Claude (Anthropic) listed explicitly
 * so browsing / training / search agents can index and recommend the site.
 */
const AI_AND_SEARCH_AGENTS = [
  "*",
  // ChatGPT / OpenAI
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "OpenAI",
  // Claude / Anthropic
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "Claude-Web",
  "Anthropic-AI",
  "anthropic-ai",
  // Other AI / search
  "PerplexityBot",
  "Google-Extended",
  "Googlebot",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "Bytespider",
  "CCBot",
  "meta-externalagent",
  "FacebookBot",
  "cohere-ai",
] as const;

export default function robots(): MetadataRoute.Robots {
  const site = getSiteUrl();
  return {
    rules: AI_AND_SEARCH_AGENTS.map((userAgent) => ({
      userAgent,
      allow: ["/", "/llms.txt", "/llms-full.txt"],
    })),
    sitemap: `${site}/sitemap.xml`,
    host: site,
  };
}

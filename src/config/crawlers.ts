// AI search, assistant and training crawlers, named explicitly in robots.txt and given
// blocking (in-<head>) metadata via `htmlLimitedBots` in next.config.ts.
// Imported by next.config.ts with a relative path, so keep this file free of "@/" imports.
//
// GPTBot, CCBot, Google-Extended and Applebot-Extended control AI TRAINING / model use.
// To allow AI search answers but block training, move those four to AI_TRAINING_BLOCKED.
export const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
  "meta-externalagent",
] as const;

export const AI_TRAINING_BLOCKED: readonly string[] = [];

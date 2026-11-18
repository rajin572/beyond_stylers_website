import { absoluteUrl } from "@/config/site";
import { isIndexingAllowed } from "@/helpers/config/envConfig";
import { LLMS_STUB, llmsSummary, textResponse } from "@/lib/llms";
import {
  categoryPath,
  getAllPublicCategories,
  getAllPublicStylists,
  stylistPath,
} from "@/lib/seoData";

// /llms-full.txt — the summary plus a live directory of every public stylist and
// portfolio category, built per request from the API (never a build-time snapshot).
export const dynamic = "force-dynamic";

export async function GET() {
  if (!isIndexingAllowed()) return textResponse(LLMS_STUB);

  const [stylists, categories] = await Promise.all([
    getAllPublicStylists().catch(() => []),
    getAllPublicCategories().catch(() => []),
  ]);

  const stylistLines = stylists.map((s) => {
    const facts = [
      s.location?.address,
      s.totalReview > 0
        ? `rated ${Number(s.averageRating ?? 0).toFixed(1)}/5 from ${s.totalReview} review${s.totalReview === 1 ? "" : "s"}`
        : null,
    ].filter(Boolean);
    return `- [${s.businessName}](${absoluteUrl(stylistPath(s.businessName))})${facts.length ? `: ${facts.join("; ")}` : ""}`;
  });

  const categoryLines = categories
    .filter((c) => c?.categoryName)
    .map((c) => `- [${c.categoryName}](${absoluteUrl(categoryPath(c._id))})`);

  const body = `${llmsSummary()}
## Stylists (${stylistLines.length})

${stylistLines.join("\n") || "No stylists are listed right now."}

## Portfolio categories (${categoryLines.length})

${categoryLines.join("\n") || "No categories are listed right now."}
`;

  return textResponse(body);
}

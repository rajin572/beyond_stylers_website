import { isIndexingAllowed } from "@/helpers/config/envConfig";
import { LLMS_STUB, llmsSummary, textResponse } from "@/lib/llms";

// /llms.txt — short Markdown summary of the site for AI assistants (GEO).
export const dynamic = "force-dynamic";

export function GET() {
  return textResponse(isIndexingAllowed() ? llmsSummary() : LLMS_STUB);
}

import { isItem, isValidSlug, isVisitId, logResumeClick } from "@/lib/resumeLinks";

// Which item on the page was tapped. The database only accepts items from
// that link's own content (Security MUST 2).
export async function POST(request: Request) {
  try {
    const body = JSON.parse(await request.text());
    const slug = typeof body?.slug === "string" ? body.slug.toLowerCase() : "";
    if (isValidSlug(slug) && isVisitId(body?.visit_id) && isItem(body?.item))
      await logResumeClick(slug, body.visit_id, body.item);
  } catch {}
  return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
}

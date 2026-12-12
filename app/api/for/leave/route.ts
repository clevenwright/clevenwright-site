import { isValidSlug, isVisitId, leaveResumeVisit } from "@/lib/resumeLinks";

// Seconds the page was visible, sent once when the visitor leaves.
export async function POST(request: Request) {
  try {
    const body = JSON.parse(await request.text());
    const slug = typeof body?.slug === "string" ? body.slug.toLowerCase() : "";
    if (isValidSlug(slug) && isVisitId(body?.visit_id)) await leaveResumeVisit(slug, body.visit_id, Number(body?.seconds));
  } catch {}
  return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
}

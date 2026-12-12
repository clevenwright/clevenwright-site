import { confirmResumeVisit, isValidSlug, isVisitId, logResumeLinkOpen } from "@/lib/resumeLinks";

// One counted visit. With a visit id (tracking v2) it confirms the pending
// visit the server started at page render; without one it falls back to the
// v1 open count. Always 204, so the page learns nothing about a slug.
export async function POST(request: Request) {
  let slug = "";
  let visitId: unknown = null;
  try {
    const body = JSON.parse(await request.text());
    slug = typeof body?.slug === "string" ? body.slug.toLowerCase() : "";
    visitId = body?.visit_id;
  } catch {
    slug = "";
  }
  if (isValidSlug(slug)) {
    if (isVisitId(visitId)) await confirmResumeVisit(slug, visitId);
    else await logResumeLinkOpen(slug);
  }
  return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
}

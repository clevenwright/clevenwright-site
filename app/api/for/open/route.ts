import { isValidSlug, logResumeLinkOpen } from "@/lib/resumeLinks";

// One open for one personal link. Takes the slug only; the Career Agent app
// counts it, throttles it and tells Cleven. Always answers 204 so the page
// learns nothing about whether a slug exists.
export async function POST(request: Request) {
  let slug = "";
  try {
    const body = await request.json();
    slug = typeof body?.slug === "string" ? body.slug.toLowerCase() : "";
  } catch {
    slug = "";
  }
  if (isValidSlug(slug)) await logResumeLinkOpen(slug);
  return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
}

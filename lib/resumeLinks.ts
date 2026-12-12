// Personal resume links: clevenwright.com/for/<slug>.
// The data lives in the Career Agent app (Supabase). This site only reads one
// link at a time through a narrow function the Career lane owns, and never
// holds any private field. Nothing here is a secret: the key used is the
// project's public (publishable) key, set in Vercel by Cleven.
import "server-only";
import { SAMPLE_LINK } from "./resumeSample";

import { LENSES, type Lens, type LensKey, type ResumeContent, type ResumeLink } from "./resumeTypes";

export { LENSES, LENS_LABELS } from "./resumeTypes";
export type { Lens, LensKey, ResumeContent, ResumeLink } from "./resumeTypes";

// Same rule the Career functions check inside themselves (Security): 3 to 60
// characters, lowercase letters, digits and hyphens.
const SLUG_RE = /^[a-z0-9][a-z0-9-]{1,58}[a-z0-9]$/;

export function isValidSlug(slug: string): boolean {
  return SLUG_RE.test(slug);
}

// New Supabase publishable keys (sb_publishable_...) go in the apikey header
// only; old JWT-style anon keys also go in Authorization.
function headersFor(key: string): Record<string, string> {
  const h: Record<string, string> = { apikey: key, "content-type": "application/json" };
  if (key.startsWith("eyJ")) h.authorization = `Bearer ${key}`;
  return h;
}

function careerConfig() {
  const url = process.env.CAREER_SUPABASE_URL;
  const key = process.env.CAREER_SUPABASE_PUBLIC_KEY;
  return url && key ? { url: url.replace(/\/$/, ""), key } : null;
}

// The stand-in page exists only on preview builds, and only until the Career
// functions are connected. Production never serves it.
function sampleAllowed(): boolean {
  return process.env.VERCEL_ENV !== "production" && !careerConfig();
}

function isLens(v: unknown): v is LensKey {
  return typeof v === "string" && (LENSES as readonly string[]).includes(v);
}

const arr = <T>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

// Security's rule: a link returns only its own lens. Accept that lens as
// content.lenses[lens], content.lens, or flat on content, and default every
// list so a missing field never breaks the page.
function normalize(raw: unknown, lens: LensKey): ResumeContent {
  const c = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  let lenses = (c.lenses && typeof c.lenses === "object" ? c.lenses : null) as ResumeContent["lenses"] | null;
  if (!lenses || !Object.keys(lenses).length) {
    const one = (c.lens && typeof c.lens === "object" ? c.lens : c) as Record<string, unknown>;
    lenses = one.kick || one.role || one.results ? { [lens]: one as unknown as Lens } : {};
  }
  for (const k of Object.keys(lenses) as LensKey[]) {
    const l = lenses[k];
    if (l) lenses[k] = { ...l, results: arr(l.results), summary: arr(l.summary), focus: arr(l.focus) };
  }
  return {
    stats: arr(c.stats),
    career: arr(c.career),
    credential: typeof c.credential === "string" ? c.credential : undefined,
    products: arr(c.products),
    studio: (c.studio as ResumeContent["studio"]) ?? undefined,
    contact: (c.contact && typeof c.contact === "object" ? c.contact : {}) as ResumeContent["contact"],
    location: typeof c.location === "string" ? c.location : undefined,
    lenses,
  };
}

export async function getResumeLink(slug: string): Promise<ResumeLink | null> {
  if (!isValidSlug(slug)) return null;
  if (sampleAllowed()) return slug === SAMPLE_LINK.slug ? SAMPLE_LINK : null;

  const cfg = careerConfig();
  if (!cfg) return null;
  try {
    const res = await fetch(`${cfg.url}/rest/v1/rpc/get_resume_link`, {
      method: "POST",
      headers: headersFor(cfg.key),
      body: JSON.stringify({ p_slug: slug }),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || typeof data !== "object" || !data.content) return null;
    const lens: LensKey = isLens(data.lens) ? data.lens : "leadership";
    return {
      slug,
      label: String(data.label ?? ""),
      lens,
      greeting: data.greeting ? String(data.greeting) : null,
      content: normalize(data.content, lens),
    };
  } catch {
    return null;
  }
}

export async function logResumeLinkOpen(slug: string): Promise<boolean> {
  if (!isValidSlug(slug)) return false;
  const cfg = careerConfig();
  if (!cfg) return sampleAllowed() && slug === SAMPLE_LINK.slug;
  try {
    const res = await fetch(`${cfg.url}/rest/v1/rpc/log_resume_link_open`, {
      method: "POST",
      headers: headersFor(cfg.key),
      body: JSON.stringify({ p_slug: slug }),
      cache: "no-store",
    });
    return res.ok;
  } catch {
    return false;
  }
}

// Visit details worked out on the server from request headers only
// (Security END-SEC-GTM-1454 MUST 1). The browser never sends location,
// device or referrer. The IP address is never read or stored here; country
// and state come from Vercel's own location headers (Legal END-LEG-GTM-1456).
import "server-only";

export type VisitContext = {
  referrer: string | null;
  device: "mobile" | "tablet" | "desktop" | "unknown";
  country: string | null;
  region: string | null;
  utmSource: string | null;
  utmCampaign: string | null;
};

const DOMAIN_RE = /^[a-z0-9.-]{1,100}$/;
const UTM_RE = /^[A-Za-z0-9._-]{1,60}$/;
const OWN_HOSTS = ["clevenwright.com", "www.clevenwright.com"];

// Domain only, never the path or query.
function referrerDomain(ref: string | null): string | null {
  if (!ref) return null;
  try {
    const host = new URL(ref).hostname.toLowerCase().replace(/^www\./, "");
    if (OWN_HOSTS.includes(host) || host.endsWith(".vercel.app")) return null;
    return DOMAIN_RE.test(host) ? host : null;
  } catch {
    return null;
  }
}

// Classify, then drop the raw user agent.
function deviceType(ua: string | null): VisitContext["device"] {
  if (!ua) return "unknown";
  if (/iPad|Tablet|PlayBook|Silk|(Android(?!.*Mobile))/i.test(ua)) return "tablet";
  if (/Mobi|iPhone|iPod|Android|BlackBerry|Opera Mini|IEMobile/i.test(ua)) return "mobile";
  return "desktop";
}

function utm(v: string | string[] | undefined): string | null {
  const s = Array.isArray(v) ? v[0] : v;
  return s && UTM_RE.test(s) ? s : null;
}

export function visitContext(
  h: Headers,
  search: Record<string, string | string[] | undefined>,
): VisitContext {
  const country = (h.get("x-vercel-ip-country") || "").toUpperCase();
  const region = (h.get("x-vercel-ip-country-region") || "").toUpperCase();
  return {
    referrer: referrerDomain(h.get("referer")),
    device: deviceType(h.get("user-agent")),
    country: /^[A-Z]{2}$/.test(country) ? country : null,
    region: /^[A-Z0-9]{1,3}$/.test(region) ? region : null,
    utmSource: utm(search.utm_source),
    utmCampaign: utm(search.utm_campaign),
  };
}

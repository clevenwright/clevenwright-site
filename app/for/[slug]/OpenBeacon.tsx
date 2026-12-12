"use client";
import { useEffect } from "react";

// Reports one open after a person has had the page visible for 3 seconds, at
// most once per browser per link per day. Link previews and mail scanners do
// not run this, so they do not count. Sends only the slug: no IP address and no
// browser details are kept by this site.
const VISIBLE_MS = 3000;

export default function OpenBeacon({ slug }: { slug: string }) {
  useEffect(() => {
    const day = new Date().toISOString().slice(0, 10);
    const key = `cw-open:${slug}:${day}`;
    try {
      if (window.localStorage.getItem(key)) return;
    } catch {
      // Storage can be blocked; then we may count a repeat visit, which is fine.
    }

    let timer: ReturnType<typeof setTimeout> | undefined;
    let sent = false;

    const send = () => {
      if (sent) return;
      sent = true;
      try {
        window.localStorage.setItem(key, "1");
      } catch {}
      void fetch("/api/for/open", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ slug }),
        keepalive: true,
      }).catch(() => {});
    };

    const arm = () => {
      clearTimeout(timer);
      if (document.visibilityState === "visible") timer = setTimeout(send, VISIBLE_MS);
    };

    arm();
    document.addEventListener("visibilitychange", arm);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", arm);
    };
  }, [slug]);

  return null;
}

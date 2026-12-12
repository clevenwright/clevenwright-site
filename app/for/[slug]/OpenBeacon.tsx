"use client";
import { useEffect } from "react";

// Reports one open per page load, after the page has been visible to a person
// for 3 seconds. Link previews and mail scanners do not run this, so they do
// not count. No cookies and no browser storage (Legal, END-LEG-CAR-1235); the
// Career Agent app caps opens at 20 per link per hour. Sends only the slug: no
// IP address and no browser details are kept by this site.
const VISIBLE_MS = 3000;

export default function OpenBeacon({ slug }: { slug: string }) {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let sent = false;

    const send = () => {
      if (sent) return;
      sent = true;
      document.removeEventListener("visibilitychange", arm);
      void fetch("/api/for/open", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ slug }),
        keepalive: true,
      }).catch(() => {});
    };

    function arm() {
      clearTimeout(timer);
      if (!sent && document.visibilityState === "visible") timer = setTimeout(send, VISIBLE_MS);
    }

    arm();
    document.addEventListener("visibilitychange", arm);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", arm);
    };
  }, [slug]);

  return null;
}

"use client";
import { useEffect } from "react";

// Counts one visit per page load after the page has been visible to a person
// for 3 seconds; link previews and mail scanners never run this. With tracking
// v2 it also reports the seconds the page was visible, once, on leave. It sends
// only the slug, the server-made visit id and a number: no cookies, no browser
// storage, no device or location claims (Security END-SEC-GTM-1454).
const VISIBLE_MS = 3000;

function post(path: string, body: Record<string, unknown>, beacon = false) {
  const data = JSON.stringify(body);
  if (beacon && navigator.sendBeacon) {
    navigator.sendBeacon(path, new Blob([data], { type: "application/json" }));
    return;
  }
  void fetch(path, { method: "POST", headers: { "content-type": "application/json" }, body: data, keepalive: true }).catch(() => {});
}

export default function OpenBeacon({ slug, visitId }: { slug: string; visitId: string | null }) {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let counted = false;
    let left = false;
    let visibleMs = 0;
    let shownAt = document.visibilityState === "visible" ? Date.now() : 0;

    const count = () => {
      if (counted) return;
      counted = true;
      post("/api/for/open", visitId ? { slug, visit_id: visitId } : { slug });
    };

    const leave = () => {
      if (left || !visitId || !counted) return;
      left = true;
      if (shownAt) visibleMs += Date.now() - shownAt;
      shownAt = 0;
      post("/api/for/leave", { slug, visit_id: visitId, seconds: Math.round(visibleMs / 1000) }, true);
    };

    function onVisibility() {
      clearTimeout(timer);
      if (document.visibilityState === "visible") {
        shownAt = Date.now();
        if (!counted) timer = setTimeout(count, VISIBLE_MS);
      } else {
        if (shownAt) visibleMs += Date.now() - shownAt;
        shownAt = 0;
      }
    }

    if (document.visibilityState === "visible") timer = setTimeout(count, VISIBLE_MS);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", leave);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", leave);
    };
  }, [slug, visitId]);

  return null;
}

"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LENSES, LENS_LABELS, type LensKey, type ResumeLink } from "@/lib/resumeTypes";
import styles from "./resume.module.css";

// Footer per Cleven (12:37 CT 12 Dec): a plain owner line and one short note.
// "This page counts visits" stays true only while this page sets no cookies,
// uses no browser storage and loads no analytics or third-party scripts.

// Logos come only from the Career data, never from page input. They are drawn
// as images (data URLs), so any script inside an SVG can never run.
function svgSrc(svg?: string): string | null {
  if (!svg || svg.length > 20000 || !/^\s*<svg[\s>]/i.test(svg)) return null;
  const withNs = /xmlns=/.test(svg) ? svg : svg.replace(/<svg/i, '<svg xmlns="http://www.w3.org/2000/svg"');
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(withNs)}`;
}

// Links from the data must be https (Security, END-SEC-GTM-1313), so a bad
// row can never put a javascript: link on the page.
function https(u?: string): string | undefined {
  if (!u) return undefined;
  try {
    return new URL(u).protocol === "https:" ? u : undefined;
  } catch {
    return undefined;
  }
}

function hex(v?: string): string | undefined {
  return v && /^#[0-9a-fA-F]{3,8}$/.test(v) ? v : undefined;
}

// Footer words (Legal END-LEG-GTM-1456). The longer line shows only when
// tracking v2 is on for this visit, so the footer always matches what is kept.
const FOOTER_V1 = "This page counts visits.";
const FOOTER_V2 =
  "This page records visits and clicks, plus the site you came from, your device type, your state and time on the page.";

export default function ResumeView({ link, visitId }: { link: ResumeLink; visitId: string | null }) {
  const { content } = link;
  // Reports which item was tapped (v2 only). Sends the item name and the
  // server-made visit id; nothing about the device or person.
  const tap = (item: string) => () => {
    if (!visitId) return;
    const data = JSON.stringify({ slug: link.slug, visit_id: visitId, item });
    if (navigator.sendBeacon) navigator.sendBeacon("/api/for/click", new Blob([data], { type: "application/json" }));
    else void fetch("/api/for/click", { method: "POST", headers: { "content-type": "application/json" }, body: data, keepalive: true }).catch(() => {});
  };
  const linkedin = https(content.contact.linkedin);
  const available = LENSES.filter((k) => content.lenses?.[k]);
  const first: LensKey = content.lenses[link.lens] ? link.lens : available[0];
  const [lensKey, setLensKey] = useState<LensKey>(first);
  const lens = content.lenses[lensKey];
  if (!lens) return null;

  const pick = (k: LensKey) => {
    setLensKey(k);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={styles.page}>
      <div className={styles.bar} role="navigation" aria-label="Resume">
        <div className={styles.barIn}>
          <Link href="/" className={styles.home} aria-label="Cleven Wright, back to clevenwright.com">
            Cleven Wright
          </Link>
          {available.length > 1 && (
            <div className={styles.tabs} role="tablist" aria-label="Resume versions">
              {available.map((k) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  aria-selected={k === lensKey}
                  className={k === lensKey ? styles.tabOn : styles.tab}
                  onClick={() => pick(k)}
                >
                  {LENS_LABELS[k]}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <main>
        <section className={styles.hero}>
          <div className={styles.heroIn}>
            <div className={styles.heroText}>
              <p className={styles.kick}>{lens.kick}</p>
              <h1>Cleven Wright</h1>
              <p className={styles.role}>{lens.role}</p>
              <p className={styles.value}>{lens.value}</p>
              <div className={styles.cta}>
                <a className={styles.btnGold} href="#contact">
                  Contact Cleven
                </a>
                {linkedin && (
                  <a className={styles.btnGhost} href={linkedin} target="_blank" rel="noopener noreferrer" onClick={tap("linkedin")}>
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
            <Image
              className={styles.photo}
              src="/cleven_speaking.jpg"
              alt="Cleven Wright speaking to an audience"
              width={520}
              height={600}
              priority
            />
          </div>
        </section>

        {content.stats.length > 0 && (
          <section className={styles.stats} aria-label="Key results">
            <div className={styles.statsIn}>
              {content.stats.slice(0, 4).map((s) => (
                <div key={s.number + s.label}>
                  <b>{s.number}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className={styles.band}>
          <div className={styles.sum}>
            <div>
              {lens.heading && <h2>{lens.heading}</h2>}
              {lens.summary?.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {lens.focus && lens.focus.length > 0 && (
                <ul className={styles.focus}>
                  {lens.focus.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              )}
            </div>
            <div className={styles.results}>
              {lens.results.map((r) => (
                <div key={r.title}>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {content.career.length > 0 && (
          <section className={`${styles.band} ${styles.alt}`}>
            <div className={styles.in}>
              <h2>Career</h2>
              {content.career.map((j) => (
                <div className={styles.job} key={j.years + j.role}>
                  <div className={styles.years}>{j.years}</div>
                  <div>
                    <h3>{j.role}</h3>
                    <div className={styles.org}>{j.company}</div>
                    <p>{j.line}</p>
                  </div>
                </div>
              ))}
              {content.credential && <p className={styles.cred}>{content.credential}</p>}
            </div>
          </section>
        )}

        {content.products.length > 0 && (
          <section className={styles.band}>
            <div className={styles.in}>
              <div className={styles.brand}>
                {svgSrc(content.studio?.logo_svg) && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className={styles.pmark}
                    src={svgSrc(content.studio?.logo_svg) as string}
                    alt={`${content.studio?.name ?? "Pyrigen"} logo`}
                    width={46}
                    height={46}
                  />
                )}
                <h2>What I build at Pyrigen</h2>
              </div>
              <p className={styles.lead}>Each one is a working product, built from the ground up. Happy to show any of them live.</p>
              <div className={styles.apps}>
                {content.products.map((p) => {
                  const logo = svgSrc(p.logo_svg);
                  const url = https(p.url);
                  const style = {
                    "--ac": hex(p.accent) ?? "var(--gold)",
                    "--tb": hex(p.tile) ?? "#101826",
                  } as React.CSSProperties;
                  return (
                  <a key={p.name} href={url} style={style} target="_blank" rel="noopener noreferrer" onClick={tap(p.name)}>
                    <div className={styles.hd}>
                      {logo && (
                        <span className={styles.tile}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={logo} alt={`${p.name} logo`} width={30} height={30} />
                        </span>
                      )}
                      <h3>{p.name}</h3>
                    </div>
                    <div className={styles.domain}>{(url ?? "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</div>
                    <p>{p.line}</p>
                  </a>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        <section className={styles.contact} id="contact">
          <div className={styles.contactIn}>
            <div>
              <h2>Let&apos;s talk</h2>
              {lens.close && <p>{lens.close}</p>}
            </div>
            <div className={styles.links}>
              {content.contact.phone && (
                <a href={`tel:${content.contact.phone.replace(/[^0-9+]/g, "")}`} onClick={tap("phone")}>
                  <small>Phone</small>
                  {content.contact.phone}
                </a>
              )}
              {content.contact.email && (
                <a href={`mailto:${content.contact.email}`} onClick={tap("email")}>
                  <small>Email</small>
                  {content.contact.email}
                </a>
              )}
              {linkedin && (
                <a href={linkedin} target="_blank" rel="noopener noreferrer" onClick={tap("linkedin")}>
                  <small>LinkedIn</small>
                  {linkedin.replace(/^https?:\/\/(www\.)?/, "")}
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.foot}>
        <div className={styles.footIn}>
          <span>
            &copy; 2026 Cleven Wright &middot;{" "}
            <Link href="/" className={styles.back}>
              clevenwright.com
            </Link>
          </span>
          <span>{visitId ? FOOTER_V2 : FOOTER_V1}</span>
        </div>
      </footer>
    </div>
  );
}

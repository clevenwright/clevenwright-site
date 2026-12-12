"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LENSES, LENS_LABELS, type LensKey, type ResumeLink } from "@/lib/resumeTypes";
import styles from "./resume.module.css";

// Page lines from Legal (END-LEG-GTM-1237). They stay true only while this
// page sets no cookies, uses no browser storage, loads no analytics or
// third-party scripts, and the open report carries just the link name.
const PUBLIC_EMAIL = "cwright@pyrigen.com";

function privacyNote(greeting?: string | null): string {
  const first = greeting?.trim().split(/\s+/)[0];
  const made = first ? `Made for ${first}. ` : "";
  return (
    `${made}When this page is opened, Cleven gets a note with the date and time so he can follow up. ` +
    `This page uses no cookies or tracking tools and collects nothing else about you. ` +
    `Questions, or want this page taken down? Email `
  );
}

export default function ResumeView({ link }: { link: ResumeLink }) {
  const { content } = link;
  const available = LENSES.filter((k) => content.lenses[k]);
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
              {link.greeting && <p className={styles.greet}>Prepared for {link.greeting}</p>}
              <p className={styles.kick}>{lens.kick}</p>
              <h1>Cleven Wright</h1>
              <p className={styles.role}>{lens.role}</p>
              <p className={styles.value}>{lens.value}</p>
              <div className={styles.cta}>
                <a className={styles.btnGold} href="#contact">
                  Contact Cleven
                </a>
                {content.contact.linkedin && (
                  <a className={styles.btnGhost} href={content.contact.linkedin}>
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
              <h2>What I build at Pyrigen</h2>
              <p className={styles.lead}>Each one is a working product, built from the ground up. Happy to show any of them live.</p>
              <div className={styles.apps}>
                {content.products.map((p) => (
                  <a key={p.name} href={p.url}>
                    <h3>{p.name}</h3>
                    <div className={styles.domain}>{p.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</div>
                    <p>{p.line}</p>
                  </a>
                ))}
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
                <a href={`tel:${content.contact.phone.replace(/[^0-9+]/g, "")}`}>
                  <small>Cell</small>
                  {content.contact.phone}
                </a>
              )}
              {content.contact.email && (
                <a href={`mailto:${content.contact.email}`}>
                  <small>Email</small>
                  {content.contact.email}
                </a>
              )}
              {content.contact.linkedin && (
                <a href={content.contact.linkedin}>
                  <small>LinkedIn</small>
                  {content.contact.linkedin.replace(/^https?:\/\/(www\.)?/, "")}
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.foot}>
        <div className={styles.footIn}>
          <Link href="/" className={styles.back}>
            &larr; Back to clevenwright.com
          </Link>
          <span>
            Cleven Wright{content.location ? ` · ${content.location}` : ""}
          </span>
        </div>
        <p className={styles.privacy}>
          {privacyNote(link.greeting)}
          <a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a>.
        </p>
      </footer>
    </div>
  );
}

// Wisebearing section for clevenwright.com. Same wording as the pyrigen.com section that Legal
// (END-LEG-GTM-0849) and Security (END-SEC-GTM-0847, final END-SEC-GTM-0857) passed; card 6 uses
// Security's fallback line. Cleven asked for it here at 05:52 CT 14 Dec ("And Cleveland Wright dot com").
// Legal END-LEG-GTM-0600: 'how we work at Pyrigen' on this personal site.
// Mockup: made-up names and tiles only, a plain face outline, never Apple's Face ID glyph or any logo.

const GOLD = "var(--gold)";

const FEATURES: { title: string; body: string }[] = [
  {
    title: "Approve with your face",
    body: "Sending email, invites and other actions that matter wait for your yes: Face ID on screen, or a spoken “send” after one Face ID per drive.",
  },
  {
    title: "Just ask",
    body: "Hold to talk, type, or go hands-free, and ask what is moving, what is stuck and what needs you.",
  },
  {
    title: "Answers out loud",
    body: "Every answer shows on screen and is spoken too, unless you switch on Silent. On a speaker or a locked phone, it keeps answers general.",
  },
  {
    title: "Permission in layers",
    body: "Wisebearing sees only what it is allowed to. Amounts stay masked until you unlock one with Face ID, and some information never reaches the app at all.",
  },
  {
    title: "Your own alert line",
    body: "Urgent alerts call your phone from Wisebearing’s own number. Wisebearing will never text you asking for a password or code.",
  },
  {
    title: "Private by design",
    body: "Wisebearing does not keep voice recordings. Each one is turned into words, then sent for deletion.",
  },
];

// Made-up example tiles for the mockup only.
const TILES = [
  { name: "Website launch", agents: 3, status: "1 needs you", dot: "#c6a44a" },
  { name: "Content studio", agents: 2, status: "All clear", dot: "#3ecf8e" },
  { name: "Client outreach", agents: 4, status: "Working", dot: "#5b8fd6" },
];

function Phone() {
  return (
    <div
      role="img"
      aria-label="Illustration of the Wisebearing app with made-up example content"
      className="mx-auto w-[290px] rounded-[46px] border border-white/15 bg-[#0d1117] p-3 shadow-[0_40px_110px_rgba(198,164,74,0.16)]"
    >
      <div className="rounded-[36px] bg-gradient-to-b from-[#132033] to-[#0b0f17] px-5 pb-6 pt-4 text-left">
        <div className="mx-auto mb-5 h-6 w-28 rounded-full bg-black" />
        <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">Good morning</p>
        <p className="mt-1 text-lg font-semibold text-white">Your agents</p>
        <div className="mt-4 space-y-2.5">
          {TILES.map((t) => (
            <div key={t.name} className="rounded-2xl bg-white/[0.06] px-4 py-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-white">{t.name}</p>
                <span className="h-2 w-2 rounded-full" style={{ background: t.dot }} />
              </div>
              <p className="mt-0.5 text-xs text-white/45">
                {t.agents} agents &middot; {t.status}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-2xl border p-4" style={{ borderColor: "rgba(198,164,74,0.4)", background: "rgba(198,164,74,0.1)" }}>
          <p className="text-[11px] uppercase tracking-[0.18em]" style={{ color: GOLD }}>
            Waiting for your yes
          </p>
          <p className="mt-1.5 text-sm text-white">Send the launch update to the client?</p>
          <div className="mt-3 flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
                <circle cx="12" cy="12" r="8.5" />
                <path d="M9 10v1M15 10v1M9 15.5c1.6 1.4 4.4 1.4 6 0" />
              </svg>
            </span>
            <span className="flex-1 rounded-full py-2 text-center text-sm font-medium text-[#0b0f17]" style={{ background: GOLD }}>
              Approve
            </span>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-full bg-white/[0.06] px-4 py-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full" style={{ background: GOLD }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0b0f17" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5.5 11a6.5 6.5 0 0 0 13 0" />
            </svg>
          </span>
          <p className="text-xs text-white/55">&ldquo;What needs me today?&rdquo;</p>
        </div>
      </div>
    </div>
  );
}

export default function Wisebearing() {
  return (
    <section id="wisebearing">
      <div className="wrap">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal">
            <div className="eyebrow">Built in-house</div>
            <p
              className="mb-5 inline-block rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.15em]"
              style={{ background: "rgba(198,164,74,0.14)", color: GOLD, fontFamily: "var(--font-poppins), sans-serif" }}
            >
              In daily use. Internal only.
            </p>
            <h2>
              Wise<span style={{ color: GOLD }}>bearing</span>
            </h2>
            <div className="prose">
              <p>
                One person. A whole team of AI agents.
                <br />
                The big decisions wait for a yes.
              </p>
              <p>
                Wisebearing is the control panel Pyrigen built to run its own company alongside AI agents. Each of your
                agents reports in on a live tile, alerts arrive within minutes when something needs a decision, and the
                whole operation fits in one pocket.
              </p>
            </div>
          </div>
          <div className="reveal">
            <Phone />
          </div>
        </div>

        <div className="ventures reveal">
          {FEATURES.map((f) => (
            <div key={f.title} className="venture" style={{ cursor: "default" }}>
              <div className="venture-name">{f.title}</div>
              <div className="venture-desc">{f.body}</div>
            </div>
          ))}
        </div>

        <div className="prose reveal" style={{ marginTop: 48 }}>
          <p>
            Wisebearing is not for sale. It is how we work at Pyrigen, and it is the same thinking we bring when we build
            custom agentic AI for other companies.
          </p>
          <p>
            <a href="https://www.pyrigen.com/meet" target="_blank" rel="noopener noreferrer" style={{ color: GOLD }}>
              Want something like this for your team? Book a time &rarr;
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

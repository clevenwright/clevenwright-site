// Shared by the server route and the client view. No data, no secrets.
export const LENSES = ["leadership", "innovation", "enablement", "sales"] as const;
export type LensKey = (typeof LENSES)[number];

export const LENS_LABELS: Record<LensKey, string> = {
  leadership: "Executive overview",
  innovation: "AI and innovation",
  enablement: "Training and enablement",
  sales: "Sales leadership",
};

// Shape agreed with the Career lane (END-CAR-GTM-1236).
export type Lens = {
  kick: string;
  role: string;
  value: string;
  heading?: string;
  summary?: string[];
  focus?: string[];
  results: { title: string; text: string }[];
  close?: string;
};

export type ResumeContent = {
  stats: { number: string; label: string }[];
  career: { role: string; company: string; years: string; line: string }[];
  credential?: string;
  products: {
    name: string;
    line: string;
    url: string;
    logo_svg?: string;
    accent?: string;
    tile?: string;
  }[];
  studio?: { name: string; logo_svg?: string };
  contact: { phone?: string; email?: string; linkedin?: string };
  location?: string;
  lenses: Partial<Record<LensKey, Lens>>;
};

export type ResumeLink = {
  slug: string;
  label: string;
  lens: LensKey;
  greeting?: string | null;
  content: ResumeContent;
};

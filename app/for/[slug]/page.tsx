import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getResumeLink } from "@/lib/resumeLinks";
import ResumeView from "./ResumeView";
import OpenBeacon from "./OpenBeacon";

// Personal links are private by design: never indexed, never cached, so a link
// turned off in the Career Agent app stops working on the next visit.
export const metadata: Metadata = {
  title: "Cleven Wright",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  openGraph: {
    title: "Cleven Wright",
    description: "Founder and CEO of Pyrigen. Results people can measure.",
    images: [{ url: "/clevenwright_og.png", width: 1200, height: 630 }],
  },
};

export default async function ForPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const link = await getResumeLink(slug.toLowerCase());
  if (!link) notFound();

  return (
    <>
      <ResumeView link={link} />
      <OpenBeacon slug={link.slug} />
    </>
  );
}

import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getResumeLink, startResumeVisit } from "@/lib/resumeLinks";
import { visitContext } from "@/lib/visitContext";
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

export default async function ForPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const link = await getResumeLink(slug.toLowerCase());
  if (!link) notFound();

  // A pending visit, started on the server from request headers. It only
  // counts once the page's beacon confirms a person had it on screen.
  const visitId = await startResumeVisit(link.slug, visitContext(await headers(), await searchParams));

  return (
    <>
      <ResumeView link={link} visitId={visitId} />
      <OpenBeacon slug={link.slug} visitId={visitId} />
    </>
  );
}

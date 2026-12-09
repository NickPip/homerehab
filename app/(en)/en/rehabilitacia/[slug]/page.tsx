import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RehabilitationPage from "../../../../components/RehabilitationPage";
import { findRehabilitationPage, rehabilitationMetadata, rehabilitationPages } from "../../../../lib/rehabilitation";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return rehabilitationPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = findRehabilitationPage((await params).slug);
  if (!page) notFound();
  return rehabilitationMetadata(page.slug, "en");
}

export default async function Page({ params }: PageProps) {
  const page = findRehabilitationPage((await params).slug);
  if (!page) notFound();
  return <RehabilitationPage slug={page.slug} locale="en" />;
}

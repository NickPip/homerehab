import BlogIndex, { blogIndexMetadata } from "../../../components/blog/BlogIndex";

// Rendered on each request from the database, so new posts appear as soon as they're published.
export const dynamic = "force-dynamic";

export const metadata = blogIndexMetadata("en");

type Props = { searchParams: Promise<{ category?: string }> };

export default async function Page({ searchParams }: Props) {
  const { category } = await searchParams;
  return <BlogIndex locale="en" category={category} />;
}

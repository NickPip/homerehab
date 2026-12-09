import BlogIndex, { blogIndexMetadata } from "../../components/blog/BlogIndex";

// Rendered on each request from the database, so new posts appear as soon as they're published.
export const dynamic = "force-dynamic";

export const metadata = blogIndexMetadata("ka");

type Props = { searchParams: Promise<{ category?: string }> };

export default async function Page({ searchParams }: Props) {
  const { category } = await searchParams;
  return <BlogIndex locale="ka" category={category} />;
}

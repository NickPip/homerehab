import BlogPost, { blogPostMetadata } from "../../../../components/blog/BlogPost";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return blogPostMetadata("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <BlogPost locale="en" slug={(await params).slug} />;
}

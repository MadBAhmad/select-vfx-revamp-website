import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { blogSlugs, buildMetadata, parseFile } from "@/lib/pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  if (!blogSlugs().includes(params.slug)) return {};
  return buildMetadata(parseFile(`blog/${params.slug}.html`));
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  if (!blogSlugs().includes(params.slug)) notFound();
  return <PageShell page={parseFile(`blog/${params.slug}.html`)} />;
}

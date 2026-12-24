import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { buildMetadata, parseFile } from "@/lib/pages";

export const dynamicParams = false;

const slugs = () =>
  fs
    .readdirSync(path.join(process.cwd(), "content", "cases"))
    .filter((f) => f.endsWith(".html"))
    .map((f) => f.replace(/\.html$/, ""));

export function generateStaticParams() {
  return slugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  if (!slugs().includes(params.slug)) return {};
  return buildMetadata(parseFile(`cases/${params.slug}.html`));
}

export default function Case({ params }: { params: { slug: string } }) {
  if (!slugs().includes(params.slug)) notFound();
  return <PageShell page={parseFile(`cases/${params.slug}.html`)} />;
}

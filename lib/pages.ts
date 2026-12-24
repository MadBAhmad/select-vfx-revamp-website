import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";

export const SITE = "https://selectvfx.studio";

export type ScriptItem = { src?: string; code?: string; type?: string };
export type ParsedPage = {
  title: string;
  styles: string[];
  body: string;
  jsonLd: string[];
  scripts: ScriptItem[];
  meta: Record<string, string>;
  canonical?: string;
};

const ROOT = path.join(process.cwd(), "content");

const unescapeHtml = (s: string) =>
  s
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

export function parseFile(file: string): ParsedPage {
  const html = fs
    .readFileSync(path.join(ROOT, file), "utf8")
    .replace(/(["'])img\//g, "$1/img/");
  const headEnd = html.indexOf("</head>");
  const head = html.slice(0, headEnd);
  let body = html.slice(html.indexOf(">", html.indexOf("<body")) + 1, html.lastIndexOf("</body>"));

  const title = unescapeHtml((head.match(/<title>([\s\S]*?)<\/title>/) || [, "Select VFX Studio"])[1] as string);

  const meta: Record<string, string> = {};
  for (const m of head.matchAll(/<meta\s+(name|property)="([^"]+)"\s+content="([^"]*)"/g)) {
    meta[m[2]] = unescapeHtml(m[3]);
  }
  const canonical = (head.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];

  const styles: string[] = [];
  for (const m of head.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) styles.push(m[1]);

  const jsonLd: string[] = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) jsonLd.push(m[1]);

  const scripts: ScriptItem[] = [];
  body = body.replace(/<script([^>]*)>([\s\S]*?)<\/script>/g, (_all, attrs: string, code: string) => {
    if (/ld\+json/.test(attrs)) return "";
    const src = (attrs.match(/src="([^"]+)"/) || [])[1];
    const type = (attrs.match(/type="([^"]+)"/) || [])[1];
    scripts.push(src ? { src } : { code, type });
    return "";
  });

  return { title, styles, body, jsonLd, scripts, meta, canonical };
}

const DEFAULTS: Record<string, { description: string; path: string }> = {
  index: {
    path: "/",
    description:
      "Select VFX Studio is a Chennai post-production house delivering visual effects for feature films and series, with TPN-certified pipelines and a founder-led team.",
  },
  studio: {
    path: "/studio",
    description:
      "About Select VFX Studio, a founder-led VFX and post-production studio in Chennai, led by Charles Jeyakumar.",
  },
  work: {
    path: "/work",
    description: "Selected film, series and commercial credits from Select VFX Studio, Chennai.",
  },
  services: {
    path: "/services",
    description:
      "Rotoscoping, paint, compositing, matchmove and CGI services from Select VFX Studio, a Chennai VFX studio for film and series.",
  },
  contact: {
    path: "/contact",
    description: "Contact Select VFX Studio in Chennai for VFX and post-production projects, bids and careers.",
  },
};

export function buildMetadata(p: ParsedPage, key?: string): Metadata {
  const d = key ? DEFAULTS[key] : undefined;
  const description = p.meta["description"] || d?.description;
  const url = p.canonical || (d ? SITE + d.path : undefined);
  const og = (n: string) => p.meta[n];
  const robots = p.meta["robots"];
  const md: Metadata = {
    title: { absolute: p.title },
    description,
    metadataBase: new URL(SITE),
    alternates: url ? { canonical: url } : undefined,
    authors: p.meta["author"] ? [{ name: p.meta["author"] }] : undefined,
    openGraph: {
      type: (og("og:type") as "website" | "article") || "website",
      siteName: "Select VFX Studio",
      title: og("og:title") || p.title,
      description: og("og:description") || description,
      url,
      images: og("og:image") ? [og("og:image")] : undefined,
    },
    twitter: {
      card: (p.meta["twitter:card"] as "summary_large_image" | "summary") || "summary_large_image",
      title: og("og:title") || p.title,
      description: og("og:description") || description,
      images: og("og:image") ? [og("og:image")] : undefined,
    },
  };
  if (robots) {
    const g: Record<string, string | number> = {};
    for (const part of robots.split(",")) {
      const [k, v] = part.trim().split(":");
      if (k === "max-snippet" || k === "max-video-preview") g[k] = Number(v);
      if (k === "max-image-preview") g[k] = v;
    }
    md.robots = {
      index: !/noindex/.test(robots),
      follow: !/nofollow/.test(robots),
      googleBot: g as never,
    };
  }
  return md;
}

export function blogSlugs(): string[] {
  return fs
    .readdirSync(path.join(ROOT, "blog"))
    .filter((f) => f.endsWith(".html"))
    .map((f) => f.replace(/\.html$/, ""));
}

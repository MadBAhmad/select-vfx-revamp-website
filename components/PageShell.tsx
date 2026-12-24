import type { ParsedPage } from "@/lib/pages";
import BrandLogoSlider from "./BrandLogoSlider";
import ScriptRunner from "./ScriptRunner";

/** Renders one converted page: its styles, JSON-LD, markup, then its scripts (client side). */
export default function PageShell({ page }: { page: ParsedPage }) {
  const footerIndex = page.body.search(/<footer\b/i);
  const bodyBeforeFooter = footerIndex < 0 ? page.body : page.body.slice(0, footerIndex);

  return (
    <>
      {page.styles.map((css, i) => (
        <style key={i} dangerouslySetInnerHTML={{ __html: css }} />
      ))}
      {page.jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: j }} />
      ))}
      <div id="svfx-root">
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: bodyBeforeFooter }} />
        {footerIndex >= 0 && (
          <>
            <BrandLogoSlider />
            <div
              style={{ display: "contents" }}
              dangerouslySetInnerHTML={{ __html: page.body.slice(footerIndex) }}
            />
          </>
        )}
      </div>
      <ScriptRunner scripts={page.scripts} />
    </>
  );
}

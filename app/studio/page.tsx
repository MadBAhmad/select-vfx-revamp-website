import PageShell from "@/components/PageShell";
import { buildMetadata, parseFile } from "@/lib/pages";

const page = parseFile("pages/studio.html");
export const metadata = buildMetadata(page, "studio");

export default function Page() {
  return <PageShell page={page} />;
}

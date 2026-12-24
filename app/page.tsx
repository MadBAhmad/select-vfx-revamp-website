import PageShell from "@/components/PageShell";
import { buildMetadata, parseFile } from "@/lib/pages";

const page = parseFile("pages/index.html");
export const metadata = buildMetadata(page, "index");

export default function Page() {
  return <PageShell page={page} />;
}

import PageShell from "@/components/PageShell";
import { buildMetadata, parseFile } from "@/lib/pages";

const page = parseFile("pages/press.html");
export const metadata = buildMetadata(page);

export default function Page() {
  return <PageShell page={page} />;
}

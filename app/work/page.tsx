import PageShell from "@/components/PageShell";
import { buildMetadata, parseFile } from "@/lib/pages";

const page = parseFile("pages/work.html");
export const metadata = buildMetadata(page, "work");

export default function Page() {
  return <PageShell page={page} />;
}

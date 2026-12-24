import PageShell from "@/components/PageShell";
import { buildMetadata, parseFile } from "@/lib/pages";

const page = parseFile("pages/services.html");
export const metadata = buildMetadata(page, "services");

export default function Page() {
  return <PageShell page={page} />;
}

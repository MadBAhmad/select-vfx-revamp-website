import PageShell from "@/components/PageShell";
import { buildMetadata, parseFile } from "@/lib/pages";

const page = parseFile("pages/contact.html");
export const metadata = buildMetadata(page, "contact");

export default function Page() {
  return <PageShell page={page} />;
}

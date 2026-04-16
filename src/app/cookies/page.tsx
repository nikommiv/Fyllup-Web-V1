import type { Metadata } from "next";
import { LegalDocumentShell } from "@/components/legal/legal-document-shell";

export const metadata: Metadata = {
  title: "Cookies | Fyllup",
  description: "Hinweise zu Cookies auf fyllup.club.",
};

/** Placeholder route linked from the global footer until a full Cookie policy exists. */
export default function CookiesPage() {
  return <LegalDocumentShell title="Cookies" />;
}

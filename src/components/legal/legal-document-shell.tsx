import type { ReactNode } from "react";

/** Shared prose container for Impressum, Datenschutz, AGB, etc. */
export function LegalDocumentShell({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-white text-slate-900 antialiased">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <article className="prose prose-slate max-w-none lg:prose-lg prose-headings:scroll-mt-24">
          <h1>{title}</h1>
          {children ?? (
            <p className="text-slate-600">
              Die inhaltliche Ausarbeitung dieser Seite erfolgt in Kürze.
            </p>
          )}
        </article>
      </div>
    </main>
  );
}

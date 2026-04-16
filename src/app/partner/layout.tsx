import { PartnerHeader } from "@/components/layout/partner-header";

export default function PartnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PartnerHeader />
      {children}
    </>
  );
}

import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = {
  title: "Terms & conditions",
  // Remove once the real page is built.
  robots: { index: false },
};

export default function TermsPage() {
  return <PagePlaceholder title="Terms & conditions" />;
}

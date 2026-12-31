import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = {
  title: "Hotel policy",
  // Remove once the real page is built.
  robots: { index: false },
};

export default function HotelPolicyPage() {
  return <PagePlaceholder title="Hotel policy" />;
}

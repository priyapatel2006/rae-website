import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = {
  title: "Wellness",
  // Remove once the real page is built.
  robots: { index: false },
};

export default function WellnessPage() {
  return <PagePlaceholder title="Wellness" />;
}

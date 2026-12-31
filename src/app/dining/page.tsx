import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = {
  title: "Dining",
  // Remove once the real page is built.
  robots: { index: false },
};

export default function DiningPage() {
  return <PagePlaceholder title="Dining" />;
}

import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = {
  title: "The Hotel",
  // Remove once the real page is built.
  robots: { index: false },
};

export default function HotelPage() {
  return <PagePlaceholder title="The Hotel" />;
}

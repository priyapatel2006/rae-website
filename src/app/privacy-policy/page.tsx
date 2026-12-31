import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = {
  title: "Privacy policy",
  // Remove once the real page is built.
  robots: { index: false },
};

export default function PrivacyPolicyPage() {
  return <PagePlaceholder title="Privacy policy" />;
}

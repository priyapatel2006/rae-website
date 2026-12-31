import type { Metadata } from "next";
import { hiraginoKakuGothic, instrumentSans } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "RAÉ by Zhiwaling",
    template: "%s | RAÉ by Zhiwaling",
  },
  description: "A place of rest & retreat in Bhutan’s Punakha Valley",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${hiraginoKakuGothic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

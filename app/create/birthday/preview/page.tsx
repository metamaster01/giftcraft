import type { Metadata } from "next";
import { PreviewClient } from "@/components/create/PreviewClient";

export const metadata: Metadata = {
  title: "Preview your gift",
  robots: { index: false },
};

export default function PreviewPage() {
  return <PreviewClient />;
}

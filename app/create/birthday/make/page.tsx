import type { Metadata } from "next";
import { Wizard } from "@/components/create/Wizard";

export const metadata: Metadata = {
  title: "Make a birthday gift",
  robots: { index: false },
};

export default function MakeBirthdayPage() {
  return <Wizard />;
}

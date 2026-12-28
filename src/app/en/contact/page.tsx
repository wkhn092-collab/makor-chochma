import type { Metadata } from "next";
import { SectionPage } from "@/components/SectionPage";
import { getCopy } from "@/content/copy";

export const metadata: Metadata = {
  title: getCopy("en").navPages.contact,
  description: getCopy("en").navDescriptions.contact,
};

export default function Page() {
  return <SectionPage locale="en" section="contact" />;
}

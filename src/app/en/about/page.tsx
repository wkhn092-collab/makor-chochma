import type { Metadata } from "next";
import { SectionPage } from "@/components/SectionPage";
import { getCopy } from "@/content/copy";

export const metadata: Metadata = {
  title: getCopy("en").navPages.about,
  description: getCopy("en").navDescriptions.about,
};

export default function Page() {
  return <SectionPage locale="en" section="about" />;
}

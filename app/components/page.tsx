import type { Metadata } from "next";
import { ComponentGallery } from "@/components/page/component-gallery";

export const metadata: Metadata = { title: "Components – elhuzain" };

export default function ComponentsPage() {
  return <ComponentGallery />;
}

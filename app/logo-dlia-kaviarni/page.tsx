import type { Metadata } from "next";
import { landings } from "@/content/landings";
import { LandingPage } from "@/components/landing/LandingPage";
import { pageMetadata } from "@/lib/metadata";

const landing = landings[0];

export const metadata: Metadata = pageMetadata({
  title: landing.title,
  description: landing.description,
  path: landing.path,
});

export default function Page() {
  return <LandingPage landing={landing} />;
}

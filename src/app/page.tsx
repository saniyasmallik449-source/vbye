import {
  HangerShowcaseSection,
  HeroRailSection,
} from "@/components/store/hero-rail-section";
import { TryTheLookRunway } from "@/components/store/runway-section";
import { StorefrontSections } from "@/components/store/storefront-sections";

export default function HomePage() {
  return (
    <>
      <HeroRailSection />
      <TryTheLookRunway />
      <HangerShowcaseSection />
      <StorefrontSections />
    </>
  );
}

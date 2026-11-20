"use client";

import { lazy, Suspense } from "react";
import { AppLayout } from "./layout/AppLayout";
import { CTASection } from "./sections/CTASection";
import { ConceptSection } from "./sections/ConceptSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { HeroSection } from "./sections/Hero/HeroSection";
import { PricingSection } from "./sections/PricingSection";
import { WhatWeAreNotSection } from "./sections/WhatWeAreNotSection";
import { EARLY_ACCESS_ENABLED } from "./lib/contentLoader";

const InvitationSection = lazy(() =>
   import("./sections/Invitation/InvitationSection").then((module) => ({
      default: module.InvitationSection,
   })),
);

export function AboutHomePage() {
   return (
      <AppLayout>
         <HeroSection />
         <FeaturesSection />
         <ConceptSection />
         <WhatWeAreNotSection />
         {EARLY_ACCESS_ENABLED ? (
            <Suspense fallback={null}>
               <InvitationSection />
            </Suspense>
         ) : null}
         <PricingSection />
         <CTASection />
      </AppLayout>
   );
}

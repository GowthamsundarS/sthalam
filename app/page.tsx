"use client";

import { useState } from "react";
import { Chrome, type DossierTabKey } from "@/components/Chrome";
import { ClosingPlate } from "@/components/ClosingPlate";
import { CollectionsScrollGallery } from "@/components/CollectionsScrollGallery";
import { ParallaxPlate } from "@/components/ParallaxPlate";
import { QuoteSection } from "@/components/QuoteSection";
import { RoomsJourney } from "@/components/RoomsJourney";
import { StudioPrologue } from "@/components/StudioPrologue";
import { site } from "@/data/content";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.fullName,
  description: site.description,
  telephone: "+917907246109",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kochi",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  areaServed: "Kochi",
};

export default function Home() {
  const [dossierOpen, setDossierOpen] = useState(false);
  const [dossierTab, setDossierTab] = useState<DossierTabKey>("floor");

  const openDossier = (tab: DossierTabKey = "floor") => {
    setDossierTab(tab);
    setDossierOpen(true);
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Chrome
        dossierOpen={dossierOpen}
        dossierTab={dossierTab}
        onOpenDossier={openDossier}
        onCloseDossier={() => setDossierOpen(false)}
        onChangeDossierTab={setDossierTab}
      />
//hey
      <main id="main">
        <StudioPrologue />
        <QuoteSection />
        <RoomsJourney />
        <CollectionsScrollGallery />
        <ParallaxPlate
          src="/media/shooting-floor.webp"
          alt="Sthalam blacked-out shooting floor with yellow cyclorama and studio lighting"
        />
        <ClosingPlate />
      </main>
    </>
  );
}

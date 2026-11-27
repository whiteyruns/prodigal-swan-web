import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { BandSection } from "@/components/BandSection";
import { SpecsTable } from "@/components/SpecsTable";
import { SchematicsSection } from "@/components/SchematicsSection";
import { GallerySection } from "@/components/GallerySection";
import { PressSection } from "@/components/PressSection";
import { EcosystemSection } from "@/components/EcosystemSection";
import { BookingCard } from "@/components/BookingCard";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <BandSection
        quote={
          <>
            Redemption&rsquo;s for suckers —{" "}
            <em>this swan&rsquo;s here to burn shit down.</em>
          </>
        }
        caption="Playa · Burning Man"
        image="/images/playa-burningman.jpg"
        alt="The open Black Rock playa at golden hour, mountains and the city on the horizon."
      />
      <SpecsTable />
      <SchematicsSection />
      <BandSection
        quote={
          <>
            We broke it, we fixed it, <em>now duck.</em>
          </>
        }
        caption="Sunset dancer"
        image="/images/sunset-dancer.jpg"
        alt="A dancer standing on the Swan's back, silhouetted against the low sun."
      />
      <GallerySection />
      <PressSection />
      <EcosystemSection />
      <BookingCard />
    </>
  );
}

import Hero from "@/components/home/Hero";
import { BrandDeck } from "@/components/home/BrandDeck";
import { Layers } from "@/components/home/Layers";
import { Call, Doctor, Intro, Notices, Offers, Services, Visit } from "@/components/home/Sections";

/**
 * The homepage: the name behind a pair of glasses, what the shop is, what goes into a pair,
 * the services, what is on offer, the brands, the eye doctor, when and where, and the notices.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Layers />
      <Services />
      <Offers />
      <BrandDeck />
      <Doctor />
      <Visit />
      <Notices />
      <Call />
    </>
  );
}

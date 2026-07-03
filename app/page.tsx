import { Hero } from "@/components/sections/hero";
import { WhatIsKusa } from "@/components/sections/what-is-kusa";
import { KitchenPromise } from "@/components/sections/kitchen-promise";
import { SignatureDishes } from "@/components/sections/signature-dishes";
import { NotJustForVegans } from "@/components/sections/not-just-for-vegans";
import { KukiVegan } from "@/components/sections/kuki-vegan";
import { VisitStrip } from "@/components/sections/visit-strip";

export default function Home() {
  return (
    <>
      <Hero />
      <WhatIsKusa />
      <KitchenPromise />
      <SignatureDishes />
      <NotJustForVegans />
      <KukiVegan />
      <VisitStrip />
    </>
  );
}

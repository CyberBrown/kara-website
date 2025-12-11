import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { HeroSection } from "~/components/home/hero";
import { OriginSection } from "~/components/home/origin";
import { ProductSection } from "~/components/home/product";
import { ScienceSection } from "~/components/home/science";
import { PracticeSection } from "~/components/home/practice";

export default component$(() => {
  return (
    <>
      <HeroSection />
      <OriginSection />
      <ProductSection />
      <ScienceSection />
      <PracticeSection />
    </>
  );
});

export const head: DocumentHead = {
  title: "KARA | Anatolian Humic Concentrate",
  meta: [
    {
      name: "description",
      content:
        "Premium soil amendment from 70-million-year-old Anatolian leonardite deposits. From the black earth.",
    },
    {
      property: "og:title",
      content: "KARA | Anatolian Humic Concentrate",
    },
    {
      property: "og:description",
      content:
        "Premium soil amendment from 70-million-year-old Anatolian leonardite deposits. From the black earth.",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
  ],
};

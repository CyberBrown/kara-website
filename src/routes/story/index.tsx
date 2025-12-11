import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";

export default component$(() => {
  return (
    <>
      {/* Hero */}
      <section class="pt-32 pb-20 lg:pt-40 lg:pb-28 px-5 md:px-10 bg-anatolian-cream">
        <div class="max-w-3xl mx-auto text-center">
          <p class="text-xs tracking-[0.2em] uppercase text-copper mb-5">
            Our Story
          </p>
          <h1 class="font-serif text-4xl md:text-5xl lg:text-6xl mb-8">
            From the black earth.
          </h1>
          <p class="text-lg text-warm-gray leading-relaxed">
            Kara begins where most things end—in the deep darkness of ancient
            organic matter, compressed by time into something extraordinary.
          </p>
        </div>
      </section>

      {/* Full Width Image */}
      <section class="relative h-[50vh] lg:h-[70vh]">
        <img
          src="/images/landscape.png"
          alt="The Anatolian plateau"
          class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-kara-black/30 to-transparent" />
      </section>

      {/* Origin Story */}
      <section class="py-24 lg:py-32 px-5 md:px-10 bg-anatolian-cream">
        <div class="max-w-3xl mx-auto">
          <h2 class="font-serif text-3xl md:text-4xl mb-8">
            The Anatolian Origin
          </h2>
          <div class="prose prose-lg text-warm-gray space-y-6">
            <p>
              Seventy million years ago, the Tethys Sea retreated from what is
              now central Anatolia. In its wake, dense forests flourished and
              fell, their organic matter accumulating in layers over geological
              time. Under the pressure of mountains forming and continents
              shifting, this ancient carbon transformed.
            </p>
            <p>
              The result is leonardite—not quite coal, not quite soil. A
              concentrated reservoir of humic substances that took millions of
              years to create. These deposits lie beneath the Anatolian plateau,
              one of the richest sources of high-quality leonardite in the
              world.
            </p>
            <p>
              The name KARA comes from Turkish. It means black. You find it in
              kara toprak—black earth—the rich, dark soil that sustained
              civilizations across the Fertile Crescent for millennia. This is
              the soil that fed the first farmers, that made Anatolia the
              cradle of agriculture.
            </p>
          </div>
        </div>
      </section>

      {/* Nigredo Section */}
      <section class="py-24 lg:py-32 px-5 md:px-10 bg-kara-black text-anatolian-cream">
        <div class="max-w-3xl mx-auto">
          <p class="text-xs tracking-[0.2em] uppercase text-copper mb-5">
            The Philosophy
          </p>
          <h2 class="font-serif text-3xl md:text-4xl mb-8">
            Nigredo: The Blackening
          </h2>
          <div class="space-y-6 text-[#aaa]">
            <p>
              In alchemical tradition, nigredo is the first stage of
              transformation. It is the blackening—the process of breaking
              down, of dissolution, of returning to essential elements before
              something new can emerge.
            </p>
            <p>
              This is precisely what humic acid does in soil. It breaks down
              minerals. It dissolves barriers. It makes nutrients available
              that were locked away. Before growth, dissolution. Before life,
              transformation.
            </p>
            <blockquote class="font-serif text-xl md:text-2xl italic text-anatolian-cream border-l-2 border-copper pl-8 my-10">
              "Before growth, dissolution. From the black earth."
            </blockquote>
            <p>
              We chose this philosophy deliberately. Modern agriculture often
              chases quick fixes—synthetic fertilizers that bypass the soil's
              natural systems. KARA works differently. It works with the soil,
              enhancing its capacity to do what it has done for millions of
              years: transform death into life.
            </p>
          </div>
        </div>
      </section>

      {/* Why Turkish Sourcing */}
      <section class="py-24 lg:py-32 px-5 md:px-10 bg-[#f8f6f2]">
        <div class="max-w-3xl mx-auto">
          <h2 class="font-serif text-3xl md:text-4xl mb-8">
            Why 100% Turkish Sourcing
          </h2>
          <div class="space-y-6 text-warm-gray">
            <p>
              Not all leonardite is equal. The humic content varies dramatically
              based on the geological conditions of its formation—temperature,
              pressure, the original organic material, the mineral content of
              surrounding rock.
            </p>
            <p>
              Anatolian leonardite consistently tests among the highest
              concentrations of humic and fulvic acids in the world. The
              specific conditions of this region—the ancient Tethys Sea
              deposits, the particular mix of flora that accumulated, the
              volcanic activity that provided trace minerals—created something
              exceptional.
            </p>
            <p>
              We source exclusively from verified Turkish deposits, maintaining
              direct relationships with the geological operations that extract
              this material. Every batch is tested for humic content, fulvic
              ratio, and trace mineral profile before it becomes KARA.
            </p>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            <div>
              <p class="font-serif text-4xl text-copper">70M</p>
              <p class="text-sm text-warm-gray mt-2">Years of formation</p>
            </div>
            <div>
              <p class="font-serif text-4xl text-copper">100%</p>
              <p class="text-sm text-warm-gray mt-2">Turkish origin</p>
            </div>
            <div>
              <p class="font-serif text-4xl text-copper">5:2</p>
              <p class="text-sm text-warm-gray mt-2">Humic to fulvic</p>
            </div>
            <div>
              <p class="font-serif text-4xl text-copper">60+</p>
              <p class="text-sm text-warm-gray mt-2">Trace minerals</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section class="py-24 lg:py-32 px-5 md:px-10 bg-anatolian-cream text-center">
        <div class="max-w-2xl mx-auto">
          <h2 class="font-serif text-3xl md:text-4xl mb-6">
            Ready to transform your soil?
          </h2>
          <p class="text-warm-gray mb-10">
            Experience the difference that 70 million years makes.
          </p>
          <a
            href="/product"
            class="inline-block bg-kara-black text-anatolian-cream px-12 py-5 text-sm tracking-[0.15em] uppercase hover:bg-copper transition-all no-underline"
          >
            Shop Now
          </a>
        </div>
      </section>
    </>
  );
});

export const head: DocumentHead = {
  title: "Our Story | KARA",
  meta: [
    {
      name: "description",
      content:
        "The story of KARA: 70 million years of geological transformation, Anatolian origins, and the philosophy of nigredo—before growth, dissolution.",
    },
  ],
};

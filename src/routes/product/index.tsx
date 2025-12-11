import { component$, useSignal } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { useCart } from "~/components/cart/cart-context";

export default component$(() => {
  const cart = useCart();
  const quantity = useSignal(1);

  return (
    <>
      {/* Product Hero */}
      <section class="pt-32 pb-20 lg:pt-40 lg:pb-28 px-5 md:px-10 bg-anatolian-cream">
        <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Product Image */}
          <div class="bg-[#f8f6f2] p-8 lg:p-16">
            <img
              src="/images/product-pouch.png"
              alt="KARA Anatolian Humic Concentrate"
              width={500}
              height={600}
              class="w-full max-w-md mx-auto"
            />
          </div>

          {/* Product Info */}
          <div>
            <p class="text-xs tracking-[0.2em] uppercase text-copper mb-4">
              Soil Amendment
            </p>
            <h1 class="font-serif text-4xl md:text-5xl mb-4">
              KARA Anatolian Humic Concentrate
            </h1>
            <p class="text-warm-gray mb-8">
              4.4 lb (2 kg) · Premium leonardite extract
            </p>

            <div class="flex items-baseline gap-4 mb-8">
              <span class="font-serif text-5xl">$29</span>
              <span class="text-light-gray text-sm">Free shipping</span>
            </div>

            {/* Quantity Selector */}
            <div class="flex items-center gap-6 mb-8">
              <span class="text-sm">Quantity</span>
              <div class="flex items-center border border-kara-black">
                <button
                  onClick$={() => {
                    if (quantity.value > 1) quantity.value--;
                  }}
                  class="w-12 h-12 flex items-center justify-center hover:bg-kara-black hover:text-anatolian-cream transition-colors"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span class="w-12 h-12 flex items-center justify-center border-x border-kara-black">
                  {quantity.value}
                </span>
                <button
                  onClick$={() => quantity.value++}
                  class="w-12 h-12 flex items-center justify-center hover:bg-kara-black hover:text-anatolian-cream transition-colors"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick$={() =>
                cart.addItem(
                  {
                    id: "KARA-AHC-4.4",
                    name: "KARA Anatolian Humic Concentrate",
                    price: 29,
                    image: "/images/product-pouch.png",
                  },
                  quantity.value
                )
              }
              class="w-full bg-kara-black text-anatolian-cream py-5 text-sm tracking-[0.15em] uppercase hover:bg-copper transition-all mb-4"
            >
              Add to Cart
            </button>

            <p class="text-xs text-light-gray text-center">
              Free shipping on all US orders
            </p>
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section class="py-20 px-5 md:px-10 bg-[#f8f6f2]">
        <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 class="font-serif text-xl mb-4">Composition</h3>
            <ul class="space-y-2 text-warm-gray text-sm">
              <li>Humic Acid (from Anatolian leonardite)</li>
              <li>Fulvic Acid (Turkish sourced)</li>
              <li>5:2 humic to fulvic ratio</li>
              <li>60+ trace minerals</li>
            </ul>
          </div>
          <div>
            <h3 class="font-serif text-xl mb-4">Specifications</h3>
            <ul class="space-y-2 text-warm-gray text-sm">
              <li>Weight: 4.4 lb (2 kg)</li>
              <li>Form: Granular</li>
              <li>Color: Dark brown to black</li>
              <li>pH: 5.5-6.5</li>
              <li>SKU: KARA-AHC-4.4</li>
            </ul>
          </div>
          <div>
            <h3 class="font-serif text-xl mb-4">Origin</h3>
            <ul class="space-y-2 text-warm-gray text-sm">
              <li>100% Turkish sourced</li>
              <li>Anatolian plateau deposits</li>
              <li>70 million year formation</li>
              <li>Batch tested for quality</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Application Guide */}
      <section id="application" class="py-24 lg:py-32 px-5 md:px-10 bg-anatolian-cream">
        <div class="max-w-4xl mx-auto">
          <div class="text-center mb-16">
            <p class="text-xs tracking-[0.2em] uppercase text-copper mb-5">
              Application
            </p>
            <h2 class="font-serif text-3xl md:text-4xl">How to Use</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div class="bg-white p-8">
              <h3 class="font-serif text-xl mb-4">Gardens & Beds</h3>
              <p class="text-warm-gray text-sm mb-4">
                Apply 1-2 lb per 100 square feet. Work into the top 2-4 inches
                of soil before planting, or top dress around established plants.
              </p>
              <p class="text-xs text-light-gray">
                Best applied in spring before the growing season.
              </p>
            </div>

            <div class="bg-white p-8">
              <h3 class="font-serif text-xl mb-4">Potted Plants</h3>
              <p class="text-warm-gray text-sm mb-4">
                Mix 1 tablespoon per gallon of potting soil. For established
                plants, sprinkle on surface and water in.
              </p>
              <p class="text-xs text-light-gray">
                Can be applied at any time during active growth.
              </p>
            </div>

            <div class="bg-white p-8">
              <h3 class="font-serif text-xl mb-4">Lawns</h3>
              <p class="text-warm-gray text-sm mb-4">
                Broadcast 2-4 lb per 1,000 square feet. Apply with a spreader
                for even distribution. Water in after application.
              </p>
              <p class="text-xs text-light-gray">
                Apply in early spring or fall for best results.
              </p>
            </div>

            <div class="bg-white p-8">
              <h3 class="font-serif text-xl mb-4">Compost Tea</h3>
              <p class="text-warm-gray text-sm mb-4">
                Add 2-3 tablespoons per gallon of water. Steep for 24-48 hours
                with occasional stirring. Strain and apply as foliar spray or
                soil drench.
              </p>
              <p class="text-xs text-light-gray">
                Use within 48 hours of brewing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section class="py-24 lg:py-32 px-5 md:px-10 bg-kara-black text-anatolian-cream">
        <div class="max-w-4xl mx-auto">
          <div class="text-center mb-16">
            <p class="text-xs tracking-[0.2em] uppercase text-copper mb-5">
              Benefits
            </p>
            <h2 class="font-serif text-3xl md:text-4xl">What KARA Does</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
            <div>
              <h3 class="font-serif text-lg mb-2">Improves Soil Structure</h3>
              <p class="text-[#aaa] text-sm">
                Humic acids bind soil particles into aggregates, improving
                aeration and water movement.
              </p>
            </div>
            <div>
              <h3 class="font-serif text-lg mb-2">Increases Nutrient Uptake</h3>
              <p class="text-[#aaa] text-sm">
                Chelates minerals into plant-available forms, making existing
                nutrients more accessible.
              </p>
            </div>
            <div>
              <h3 class="font-serif text-lg mb-2">Enhances Water Retention</h3>
              <p class="text-[#aaa] text-sm">
                Humic substances can hold up to 20x their weight in water,
                reducing drought stress.
              </p>
            </div>
            <div>
              <h3 class="font-serif text-lg mb-2">Stimulates Root Growth</h3>
              <p class="text-[#aaa] text-sm">
                Research shows 50% more root mass when humic and fulvic acids
                are applied together.
              </p>
            </div>
            <div>
              <h3 class="font-serif text-lg mb-2">Feeds Soil Biology</h3>
              <p class="text-[#aaa] text-sm">
                Provides carbon food source for beneficial bacteria and fungi
                in the soil food web.
              </p>
            </div>
            <div>
              <h3 class="font-serif text-lg mb-2">Buffers pH</h3>
              <p class="text-[#aaa] text-sm">
                Helps moderate soil pH extremes, making nutrients available
                across a wider range.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Shipping Info */}
      <section class="py-20 px-5 md:px-10 bg-[#f8f6f2]">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="font-serif text-2xl mb-6">Shipping Information</h2>
          <p class="text-warm-gray mb-4">
            Free standard shipping on all US orders. Orders typically ship
            within 1-2 business days.
          </p>
          <p class="text-sm text-light-gray">
            International shipping available. Contact us for rates.
          </p>
        </div>
      </section>
    </>
  );
});

export const head: DocumentHead = {
  title: "KARA Anatolian Humic Concentrate | $29 with Free Shipping",
  meta: [
    {
      name: "description",
      content:
        "Premium soil amendment from 70-million-year-old Anatolian leonardite. 4.4 lb pouch with humic and fulvic acids in optimal 5:2 ratio. Free US shipping.",
    },
  ],
};

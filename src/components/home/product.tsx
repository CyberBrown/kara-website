import { component$ } from "@builder.io/qwik";
import { useCart } from "~/components/cart/cart-context";

export const ProductSection = component$(() => {
  const cart = useCart();

  return (
    <section id="product" class="bg-anatolian-cream py-24 lg:py-32 px-5 md:px-10">
      <div class="text-center mb-16">
        <p class="text-xs tracking-[0.2em] uppercase text-copper mb-5">
          The Product
        </p>
        <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl mb-5 max-w-2xl mx-auto">
          Pure Anatolian humic complex.
        </h2>
        <p class="text-lg text-warm-gray max-w-xl mx-auto">
          100% Turkish sourced. Humic and fulvic acids in perfect balance.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 max-w-6xl mx-auto items-center">
        {/* Features Left */}
        <div class="space-y-8 text-center lg:text-left order-2 lg:order-1">
          <div>
            <h4 class="font-serif text-lg mb-2">Humic Acid</h4>
            <p class="text-sm text-warm-gray leading-relaxed">
              Large molecule. Long-term soil conditioning, cation exchange, water
              retention.
            </p>
          </div>
          <div>
            <h4 class="font-serif text-lg mb-2">Fulvic Acid</h4>
            <p class="text-sm text-warm-gray leading-relaxed">
              Small molecule. Immediate nutrient transport, cellular penetration,
              chelation.
            </p>
          </div>
          <div>
            <h4 class="font-serif text-lg mb-2">5:2 Ratio</h4>
            <p class="text-sm text-warm-gray leading-relaxed">
              Virginia Tech research: 50% more root mass than either component
              alone.
            </p>
          </div>
        </div>

        {/* Product Image */}
        <div class="order-1 lg:order-2">
          <img
            src="/images/product-pouch.png"
            alt="KARA pouch product"
            width={350}
            height={450}
            class="w-full max-w-sm mx-auto"
          />
        </div>

        {/* Product Details Right */}
        <div class="text-center lg:text-left order-3">
          <h3 class="font-serif text-2xl mb-2">KARA</h3>
          <p class="text-sm text-warm-gray mb-8">
            Anatolian Humic Concentrate · 4.4 lb
          </p>
          <p class="font-serif text-4xl md:text-5xl text-kara-black mb-2">$29</p>
          <p class="text-xs text-light-gray mb-8">Free shipping</p>
          <button
            onClick$={() =>
              cart.addItem({
                id: "KARA-AHC-4.4",
                name: "KARA Anatolian Humic Concentrate",
                price: 29,
                image: "/images/product-pouch.png",
              })
            }
            class="inline-block bg-kara-black text-anatolian-cream px-12 py-5 text-sm tracking-[0.15em] uppercase hover:bg-copper transition-all cursor-pointer"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
});

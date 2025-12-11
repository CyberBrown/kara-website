import { component$ } from "@builder.io/qwik";

export const OriginSection = component$(() => {
  return (
    <section
      id="origin"
      class="bg-kara-black text-anatolian-cream grid grid-cols-1 lg:grid-cols-2 gap-0"
    >
      <img
        src="/images/landscape.png"
        alt="Anatolian plateau at golden hour"
        width={800}
        height={600}
        class="w-full h-80 lg:h-[600px] object-cover order-2 lg:order-1"
      />
      <div class="py-20 lg:py-32 px-5 md:px-10 lg:px-20 order-1 lg:order-2">
        <p class="text-xs tracking-[0.2em] uppercase text-copper mb-5">
          The Origin
        </p>
        <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl mb-8 max-w-lg">
          Seventy million years in the making.
        </h2>
        <p class="text-base md:text-lg text-[#aaa] leading-relaxed max-w-lg mb-8">
          Deep beneath the Anatolian plateau, ancient organic matter has been
          transforming under geological pressure for 70 million years. The
          result: leonardite—concentrated humic substances that hold the key to
          soil vitality.
        </p>
        <blockquote class="font-serif text-lg md:text-xl italic text-anatolian-cream border-l-2 border-copper pl-8 my-10 leading-relaxed max-w-lg">
          "Kara means black in Turkish. It appears in kara toprak—black
          earth—the fertile soil that sustained civilizations across the
          Fertile Crescent."
        </blockquote>
        <p class="text-base md:text-lg text-[#aaa] leading-relaxed max-w-lg">
          The alchemists called the first stage of transformation{" "}
          <em>nigredo</em>—the blackening. Before growth, before life:
          dissolution. This is what humic acid does. It breaks down. It makes
          available. It transforms.
        </p>
      </div>
    </section>
  );
});

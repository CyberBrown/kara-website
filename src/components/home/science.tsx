import { component$ } from "@builder.io/qwik";

export const ScienceSection = component$(() => {
  const stats = [
    { number: "70M", label: "Years of formation" },
    { number: "50%", label: "More root mass" },
    { number: "60+", label: "Trace minerals" },
    { number: "100%", label: "Turkish origin" },
  ];

  return (
    <section
      id="science"
      class="bg-[#f8f6f2] grid grid-cols-1 lg:grid-cols-2 gap-0 items-center"
    >
      <div class="py-24 lg:py-32 px-5 md:px-10 lg:px-20">
        <p class="text-xs tracking-[0.2em] uppercase text-copper mb-5">
          The Science
        </p>
        <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl mb-8 max-w-lg">
          Ancient carbon, modern soil.
        </h2>
        <p class="text-base md:text-lg text-warm-gray leading-relaxed max-w-lg">
          Leonardite is oxidized lignite—ancient plant matter compressed over
          geological time. Unlike raw compost, these humic substances are fully
          stabilized, ready to integrate into your soil's carbon cycle
          immediately.
        </p>

        <div class="grid grid-cols-2 gap-8 mt-12">
          {stats.map((stat) => (
            <div key={stat.label} class="text-left">
              <p class="font-serif text-4xl md:text-5xl text-copper leading-none">
                {stat.number}
              </p>
              <p class="text-sm text-warm-gray mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <img
        src="/images/geological.png"
        alt="Geological strata showing leonardite deposits"
        width={800}
        height={500}
        class="w-full h-80 lg:h-[500px] object-cover"
      />
    </section>
  );
});

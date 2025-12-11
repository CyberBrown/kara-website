import { component$ } from "@builder.io/qwik";
import { Link } from "@builder.io/qwik-city";

export const HeroSection = component$(() => {
  return (
    <section class="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-anatolian-cream to-[#ebe7df]">
      <div class="text-center z-10 px-5 md:px-10 max-w-3xl">
        <img
          src="/images/kara-wordmark.png"
          alt="KARA"
          width={320}
          height={80}
          class="w-56 md:w-80 h-auto mx-auto mb-8 animate-fadeInUp"
        />
        <p class="font-serif text-xl md:text-2xl italic text-warm-gray mb-5 animate-fadeInUp-delay-1">
          From the black earth.
        </p>
        <p class="text-xs md:text-sm text-light-gray tracking-[0.15em] uppercase mb-12 animate-fadeInUp-delay-2">
          Anatolian Humic Concentrate
        </p>
        <Link
          href="/product"
          class="inline-block bg-kara-black text-anatolian-cream px-12 py-5 text-sm tracking-[0.15em] uppercase hover:bg-copper hover:-translate-y-0.5 hover:shadow-lg hover:shadow-copper/30 transition-all animate-fadeInUp-delay-3 no-underline"
        >
          Discover
        </Link>
      </div>

      {/* Scroll indicator */}
      <a
        href="#origin"
        class="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce-scroll"
        aria-label="Scroll to content"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          class="w-6 h-6 text-warm-gray"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3"
          />
        </svg>
      </a>
    </section>
  );
});

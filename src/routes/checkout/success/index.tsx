import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { Link } from "@builder.io/qwik-city";

export default component$(() => {
  return (
    <section class="pt-32 pb-20 lg:pt-40 lg:pb-28 px-5 md:px-10 bg-anatolian-cream min-h-screen">
      <div class="max-w-2xl mx-auto text-center">
        {/* Success Icon */}
        <div class="w-20 h-20 mx-auto mb-8 rounded-full bg-copper/10 flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
            class="w-10 h-10 text-copper"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M4.5 12.75l6 6 9-13.5"
            />
          </svg>
        </div>

        <h1 class="font-serif text-3xl md:text-4xl mb-4">
          Thank you for your order.
        </h1>
        <p class="text-warm-gray text-lg mb-8">
          Your KARA is on its way. You'll receive a confirmation email shortly.
        </p>

        <div class="bg-[#f8f6f2] p-8 mb-12 text-left">
          <h2 class="font-serif text-xl mb-4">What happens next?</h2>
          <ul class="space-y-3 text-warm-gray">
            <li class="flex gap-3">
              <span class="text-copper">1.</span>
              You'll receive an order confirmation email within a few minutes.
            </li>
            <li class="flex gap-3">
              <span class="text-copper">2.</span>
              Your order will ship within 1-2 business days.
            </li>
            <li class="flex gap-3">
              <span class="text-copper">3.</span>
              You'll receive tracking information when your order ships.
            </li>
            <li class="flex gap-3">
              <span class="text-copper">4.</span>
              Delivery typically takes 3-7 business days.
            </li>
          </ul>
        </div>

        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/practice"
            class="inline-block border border-kara-black text-kara-black px-8 py-4 text-sm tracking-widest uppercase hover:bg-kara-black hover:text-anatolian-cream transition-all no-underline"
          >
            Read Our Guides
          </Link>
          <Link
            href="/"
            class="inline-block bg-kara-black text-anatolian-cream px-8 py-4 text-sm tracking-widest uppercase hover:bg-copper transition-all no-underline"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
});

export const head: DocumentHead = {
  title: "Order Confirmed | KARA",
  meta: [
    {
      name: "description",
      content: "Thank you for your KARA order.",
    },
  ],
};

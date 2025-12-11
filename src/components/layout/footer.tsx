import { component$ } from "@builder.io/qwik";
import { Link } from "@builder.io/qwik-city";
import { NewsletterForm } from "~/components/ui/newsletter-form";

export const Footer = component$(() => {
  return (
    <footer class="bg-kara-black text-anatolian-cream py-20 px-5 md:px-10">
      <div class="max-w-6xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
          {/* Brand Column */}
          <div class="lg:col-span-1">
            <img
              src="/images/kara-wordmark.png"
              alt="KARA"
              class="h-8 mb-5 invert"
            />
            <p class="font-serif italic text-warm-gray mb-6">
              From the black earth.
            </p>
            {/* Nazar Mark */}
            <svg
              class="w-10 h-10"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="#B87333"
                stroke-width="2"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r="30"
                stroke="#B87333"
                stroke-width="2"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r="15"
                stroke="#B87333"
                stroke-width="2"
                fill="none"
              />
              <circle cx="50" cy="50" r="5" fill="#B87333" />
            </svg>
          </div>

          {/* Shop Column */}
          <div>
            <h4 class="text-xs tracking-widest uppercase text-copper mb-6">
              Shop
            </h4>
            <ul class="list-none space-y-3">
              <li>
                <Link
                  href="/product"
                  class="text-warm-gray hover:text-anatolian-cream transition-colors text-sm no-underline"
                >
                  4.4 lb Pouch
                </Link>
              </li>
              <li>
                <Link
                  href="/product"
                  class="text-warm-gray hover:text-anatolian-cream transition-colors text-sm no-underline"
                >
                  Bulk Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Learn Column */}
          <div>
            <h4 class="text-xs tracking-widest uppercase text-copper mb-6">
              Learn
            </h4>
            <ul class="list-none space-y-3">
              <li>
                <Link
                  href="/story"
                  class="text-warm-gray hover:text-anatolian-cream transition-colors text-sm no-underline"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/practice"
                  class="text-warm-gray hover:text-anatolian-cream transition-colors text-sm no-underline"
                >
                  The Practice
                </Link>
              </li>
              <li>
                <Link
                  href="/product#application"
                  class="text-warm-gray hover:text-anatolian-cream transition-colors text-sm no-underline"
                >
                  How to Use
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h4 class="text-xs tracking-widest uppercase text-copper mb-6">
              Newsletter
            </h4>
            <p class="text-warm-gray text-sm mb-4">
              Soil wisdom, delivered seasonally.
            </p>
            <NewsletterForm variant="footer" />
          </div>
        </div>

        {/* Bottom Bar */}
        <div class="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p class="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} KARA. All rights reserved.
          </p>
          <div class="flex gap-6">
            <Link
              href="/privacy"
              class="text-gray-600 hover:text-copper transition-colors text-xs no-underline"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              class="text-gray-600 hover:text-copper transition-colors text-xs no-underline"
            >
              Terms
            </Link>
            <Link
              href="/shipping"
              class="text-gray-600 hover:text-copper transition-colors text-xs no-underline"
            >
              Shipping
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
});

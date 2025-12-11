import { component$, useSignal, useOnWindow, $ } from "@builder.io/qwik";
import { Link } from "@builder.io/qwik-city";
import { useCart } from "~/components/cart/cart-context";

export const Navbar = component$(() => {
  const scrolled = useSignal(false);
  const mobileMenuOpen = useSignal(false);
  const cart = useCart();

  useOnWindow(
    "scroll",
    $(() => {
      scrolled.value = window.scrollY > 50;
    })
  );

  return (
    <nav
      class={[
        "fixed top-0 left-0 right-0 z-50 px-5 md:px-10 py-5 flex justify-between items-center transition-all duration-300",
        scrolled.value
          ? "bg-anatolian-cream/95 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent",
      ]}
    >
      <Link href="/">
        <img
          src="/images/kara-wordmark.png"
          alt="KARA"
          width={120}
          height={28}
          class="h-7 w-auto"
        />
      </Link>

      {/* Desktop Navigation */}
      <ul class="hidden md:flex gap-10 list-none">
        <li>
          <Link
            href="/story"
            class="text-kara-black text-sm tracking-wider hover:text-copper transition-colors no-underline"
          >
            Story
          </Link>
        </li>
        <li>
          <Link
            href="/product"
            class="text-kara-black text-sm tracking-wider hover:text-copper transition-colors no-underline"
          >
            Product
          </Link>
        </li>
        <li>
          <Link
            href="/practice"
            class="text-kara-black text-sm tracking-wider hover:text-copper transition-colors no-underline"
          >
            Practice
          </Link>
        </li>
      </ul>

      <div class="flex items-center gap-4">
        {/* Cart Button */}
        <Link
          href="/cart"
          class="relative text-kara-black hover:text-copper transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="w-6 h-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
            />
          </svg>
          {cart.totalItems > 0 && (
            <span class="absolute -top-2 -right-2 bg-copper text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {cart.totalItems}
            </span>
          )}
        </Link>

        {/* Shop CTA */}
        <Link
          href="/product"
          class="hidden md:block bg-kara-black text-anatolian-cream px-7 py-3 text-xs tracking-widest uppercase hover:bg-copper transition-all no-underline"
        >
          Shop
        </Link>

        {/* Mobile Menu Button */}
        <button
          class="md:hidden text-kara-black"
          onClick$={() => (mobileMenuOpen.value = !mobileMenuOpen.value)}
          aria-label="Toggle menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="w-6 h-6"
          >
            {mobileMenuOpen.value ? (
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen.value && (
        <div class="absolute top-full left-0 right-0 bg-anatolian-cream/95 backdrop-blur-md shadow-lg md:hidden">
          <ul class="flex flex-col py-6 px-5 gap-4 list-none">
            <li>
              <Link
                href="/story"
                class="text-kara-black text-base tracking-wider hover:text-copper transition-colors no-underline block py-2"
                onClick$={() => (mobileMenuOpen.value = false)}
              >
                Story
              </Link>
            </li>
            <li>
              <Link
                href="/product"
                class="text-kara-black text-base tracking-wider hover:text-copper transition-colors no-underline block py-2"
                onClick$={() => (mobileMenuOpen.value = false)}
              >
                Product
              </Link>
            </li>
            <li>
              <Link
                href="/practice"
                class="text-kara-black text-base tracking-wider hover:text-copper transition-colors no-underline block py-2"
                onClick$={() => (mobileMenuOpen.value = false)}
              >
                Practice
              </Link>
            </li>
            <li class="pt-4">
              <Link
                href="/product"
                class="bg-kara-black text-anatolian-cream px-7 py-3 text-xs tracking-widest uppercase hover:bg-copper transition-all no-underline inline-block"
                onClick$={() => (mobileMenuOpen.value = false)}
              >
                Shop
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
});

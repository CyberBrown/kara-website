import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { Link } from "@builder.io/qwik-city";
import { useCart } from "~/components/cart/cart-context";

export default component$(() => {
  const cart = useCart();

  return (
    <section class="pt-32 pb-20 lg:pt-40 lg:pb-28 px-5 md:px-10 bg-anatolian-cream min-h-screen">
      <div class="max-w-4xl mx-auto">
        <h1 class="font-serif text-3xl md:text-4xl mb-12">Your Cart</h1>

        {cart.items.length === 0 ? (
          <div class="text-center py-16">
            <p class="text-warm-gray mb-8">Your cart is empty.</p>
            <Link
              href="/product"
              class="inline-block bg-kara-black text-anatolian-cream px-10 py-4 text-sm tracking-widest uppercase hover:bg-copper transition-all no-underline"
            >
              Shop Now
            </Link>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div class="border-t border-kara-black/10">
              {cart.items.map((item) => (
                <div
                  key={item.id}
                  class="flex flex-col md:flex-row md:items-center gap-6 py-8 border-b border-kara-black/10"
                >
                  {/* Product Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    width={120}
                    height={120}
                    class="w-24 h-24 object-contain bg-[#f8f6f2]"
                  />

                  {/* Product Info */}
                  <div class="flex-1">
                    <h3 class="font-serif text-lg mb-1">{item.name}</h3>
                    <p class="text-warm-gray text-sm">4.4 lb (2 kg)</p>
                  </div>

                  {/* Quantity Controls */}
                  <div class="flex items-center gap-4">
                    <div class="flex items-center border border-kara-black">
                      <button
                        onClick$={() =>
                          cart.updateQuantity(item.id, item.quantity - 1)
                        }
                        class="w-10 h-10 flex items-center justify-center hover:bg-kara-black hover:text-anatolian-cream transition-colors"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span class="w-10 h-10 flex items-center justify-center border-x border-kara-black text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick$={() =>
                          cart.updateQuantity(item.id, item.quantity + 1)
                        }
                        class="w-10 h-10 flex items-center justify-center hover:bg-kara-black hover:text-anatolian-cream transition-colors"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div class="text-right md:w-24">
                    <p class="font-serif text-xl">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    {item.quantity > 1 && (
                      <p class="text-xs text-light-gray">
                        ${item.price} each
                      </p>
                    )}
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick$={() => cart.removeItem(item.id)}
                    class="text-warm-gray hover:text-terracotta transition-colors"
                    aria-label="Remove item"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="1.5"
                      stroke="currentColor"
                      class="w-5 h-5"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div class="mt-12 flex flex-col md:flex-row md:justify-between md:items-start gap-8">
              <div class="text-warm-gray text-sm">
                <p>Free shipping on all US orders.</p>
                <p>International shipping calculated at checkout.</p>
              </div>

              <div class="bg-[#f8f6f2] p-8 md:w-80">
                <div class="flex justify-between mb-4">
                  <span class="text-warm-gray">Subtotal</span>
                  <span class="font-serif text-xl">
                    ${cart.totalPrice.toFixed(2)}
                  </span>
                </div>
                <div class="flex justify-between mb-6 pb-6 border-b border-kara-black/10">
                  <span class="text-warm-gray">Shipping</span>
                  <span class="text-sm">Free</span>
                </div>
                <div class="flex justify-between mb-8">
                  <span class="font-serif text-lg">Total</span>
                  <span class="font-serif text-2xl">
                    ${cart.totalPrice.toFixed(2)}
                  </span>
                </div>

                <Link
                  href="/checkout"
                  class="block w-full bg-kara-black text-anatolian-cream py-4 text-center text-sm tracking-widest uppercase hover:bg-copper transition-all no-underline"
                >
                  Checkout
                </Link>

                <p class="text-xs text-light-gray text-center mt-4">
                  Secure checkout powered by Stripe
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
});

export const head: DocumentHead = {
  title: "Cart | KARA",
  meta: [
    {
      name: "description",
      content: "Your KARA shopping cart.",
    },
  ],
};

import { component$, useSignal, $ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { server$ } from "@builder.io/qwik-city";
import { Link } from "@builder.io/qwik-city";
import { useCart } from "~/components/cart/cart-context";

const createCheckoutSession = server$(
  async (items: { id: string; quantity: number }[]) => {
    const stripeSecretKey = import.meta.env.VITE_STRIPE_SECRET_KEY;

    if (!stripeSecretKey) {
      console.log("Stripe not configured - demo mode");
      return { url: null, demo: true };
    }

    const Stripe = (await import("stripe")).default;
    const stripe = new Stripe(stripeSecretKey);

    // Map cart items to Stripe line items
    const lineItems = items.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: "KARA Anatolian Humic Concentrate",
          description: "4.4 lb (2 kg) - Premium leonardite extract",
          images: ["https://kara.earth/images/product-pouch.png"],
        },
        unit_amount: 2900, // $29.00 in cents
      },
      quantity: item.quantity,
    }));

    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: lineItems,
        mode: "payment",
        success_url: `${import.meta.env.VITE_SITE_URL || "http://localhost:5173"}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${import.meta.env.VITE_SITE_URL || "http://localhost:5173"}/cart`,
        shipping_address_collection: {
          allowed_countries: ["US"],
        },
        shipping_options: [
          {
            shipping_rate_data: {
              type: "fixed_amount",
              fixed_amount: {
                amount: 0,
                currency: "usd",
              },
              display_name: "Free shipping",
              delivery_estimate: {
                minimum: {
                  unit: "business_day",
                  value: 3,
                },
                maximum: {
                  unit: "business_day",
                  value: 7,
                },
              },
            },
          },
        ],
      });

      return { url: session.url, demo: false };
    } catch (error) {
      console.error("Stripe error:", error);
      return { url: null, demo: false, error: "Failed to create checkout session" };
    }
  }
);

export default component$(() => {
  const cart = useCart();
  const isLoading = useSignal(false);
  const error = useSignal("");
  const isDemoMode = useSignal(false);

  const handleCheckout = $(async () => {
    if (cart.items.length === 0) return;

    isLoading.value = true;
    error.value = "";

    try {
      const result = await createCheckoutSession(
        cart.items.map((item) => ({ id: item.id, quantity: item.quantity }))
      );

      if (result.demo) {
        isDemoMode.value = true;
        isLoading.value = false;
        return;
      }

      if (result.url) {
        window.location.href = result.url;
      } else {
        error.value = result.error || "Failed to create checkout session";
        isLoading.value = false;
      }
    } catch {
      error.value = "Something went wrong. Please try again.";
      isLoading.value = false;
    }
  });

  if (cart.items.length === 0) {
    return (
      <section class="pt-32 pb-20 lg:pt-40 lg:pb-28 px-5 md:px-10 bg-anatolian-cream min-h-screen">
        <div class="max-w-2xl mx-auto text-center">
          <h1 class="font-serif text-3xl md:text-4xl mb-6">Checkout</h1>
          <p class="text-warm-gray mb-8">Your cart is empty.</p>
          <Link
            href="/product"
            class="inline-block bg-kara-black text-anatolian-cream px-10 py-4 text-sm tracking-widest uppercase hover:bg-copper transition-all no-underline"
          >
            Shop Now
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section class="pt-32 pb-20 lg:pt-40 lg:pb-28 px-5 md:px-10 bg-anatolian-cream min-h-screen">
      <div class="max-w-2xl mx-auto">
        <h1 class="font-serif text-3xl md:text-4xl mb-12 text-center">
          Checkout
        </h1>

        {isDemoMode.value ? (
          <div class="bg-[#f8f6f2] p-8 text-center">
            <h2 class="font-serif text-2xl mb-4">Demo Mode</h2>
            <p class="text-warm-gray mb-6">
              Stripe is not configured. In production, you would be redirected
              to Stripe's secure checkout to complete your purchase.
            </p>
            <p class="text-sm text-light-gray mb-8">
              To enable real checkout, add your Stripe keys to the environment
              variables.
            </p>
            <Link
              href="/cart"
              class="inline-block border border-kara-black text-kara-black px-8 py-3 text-sm tracking-widest uppercase hover:bg-kara-black hover:text-anatolian-cream transition-all no-underline"
            >
              Back to Cart
            </Link>
          </div>
        ) : (
          <>
            {/* Order Summary */}
            <div class="bg-[#f8f6f2] p-8 mb-8">
              <h2 class="font-serif text-xl mb-6">Order Summary</h2>

              {cart.items.map((item) => (
                <div
                  key={item.id}
                  class="flex justify-between items-center py-4 border-b border-kara-black/10"
                >
                  <div class="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      width={60}
                      height={60}
                      class="w-14 h-14 object-contain"
                    />
                    <div>
                      <p class="font-serif">{item.name}</p>
                      <p class="text-xs text-warm-gray">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <p class="font-serif">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}

              <div class="pt-6 space-y-2">
                <div class="flex justify-between text-sm">
                  <span class="text-warm-gray">Subtotal</span>
                  <span>${cart.totalPrice.toFixed(2)}</span>
                </div>
                <div class="flex justify-between text-sm">
                  <span class="text-warm-gray">Shipping</span>
                  <span>Free</span>
                </div>
                <div class="flex justify-between pt-4 border-t border-kara-black/10">
                  <span class="font-serif text-lg">Total</span>
                  <span class="font-serif text-2xl">
                    ${cart.totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {error.value && (
              <p class="text-terracotta text-sm text-center mb-6">
                {error.value}
              </p>
            )}

            <button
              onClick$={handleCheckout}
              disabled={isLoading.value}
              class="w-full bg-kara-black text-anatolian-cream py-5 text-sm tracking-widest uppercase hover:bg-copper transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading.value ? "Processing..." : "Proceed to Payment"}
            </button>

            <p class="text-xs text-light-gray text-center mt-4">
              You'll be redirected to Stripe's secure checkout
            </p>

            <div class="mt-8 text-center">
              <Link
                href="/cart"
                class="text-warm-gray hover:text-copper text-sm no-underline"
              >
                ← Back to Cart
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
});

export const head: DocumentHead = {
  title: "Checkout | KARA",
  meta: [
    {
      name: "description",
      content: "Complete your KARA purchase.",
    },
  ],
};

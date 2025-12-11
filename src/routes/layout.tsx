import { component$, Slot } from "@builder.io/qwik";
import type { RequestHandler } from "@builder.io/qwik-city";
import { Navbar } from "~/components/layout/navbar";
import { Footer } from "~/components/layout/footer";
import { CartProvider } from "~/components/cart/cart-context";

export const onGet: RequestHandler = async ({ cacheControl }) => {
  cacheControl({
    staleWhileRevalidate: 60 * 60 * 24 * 7,
    maxAge: 5,
  });
};

export default component$(() => {
  return (
    <CartProvider>
      <Navbar />
      <main>
        <Slot />
      </main>
      <Footer />
    </CartProvider>
  );
});

import { component$, useSignal } from "@builder.io/qwik";
import { server$ } from "@builder.io/qwik-city";

const subscribeToNewsletter = server$(async (email: string) => {
  // In production, this would save to Cloudflare KV or D1
  // For now, just log and return success
  console.log("Newsletter signup:", email);
  return { success: true };
});

interface NewsletterFormProps {
  variant?: "footer" | "inline";
}

export const NewsletterForm = component$<NewsletterFormProps>(
  ({ variant = "inline" }) => {
    const email = useSignal("");
    const status = useSignal<"idle" | "loading" | "success" | "error">("idle");

    const isFooter = variant === "footer";

    return (
      <form
        preventdefault:submit
        onSubmit$={async () => {
          if (!email.value) return;
          status.value = "loading";
          try {
            await subscribeToNewsletter(email.value);
            status.value = "success";
            email.value = "";
          } catch {
            status.value = "error";
          }
        }}
        class={isFooter ? "flex flex-col gap-3" : "flex gap-3"}
      >
        {status.value === "success" ? (
          <p
            class={
              isFooter
                ? "text-copper text-sm"
                : "text-copper text-sm py-3"
            }
          >
            Thank you for subscribing.
          </p>
        ) : (
          <>
            <input
              type="email"
              value={email.value}
              onInput$={(e) =>
                (email.value = (e.target as HTMLInputElement).value)
              }
              placeholder="Your email"
              required
              class={[
                "bg-transparent border px-4 py-3 text-sm focus:outline-none focus:border-copper transition-colors",
                isFooter
                  ? "border-gray-700 text-anatolian-cream placeholder:text-gray-600 w-full"
                  : "border-kara-black text-kara-black placeholder:text-warm-gray flex-1",
              ]}
            />
            <button
              type="submit"
              disabled={status.value === "loading"}
              class={[
                "px-6 py-3 text-xs tracking-widest uppercase transition-all disabled:opacity-50",
                isFooter
                  ? "bg-copper text-white hover:bg-terracotta"
                  : "bg-kara-black text-anatolian-cream hover:bg-copper",
              ]}
            >
              {status.value === "loading" ? "..." : "Subscribe"}
            </button>
          </>
        )}
        {status.value === "error" && (
          <p class="text-terracotta text-xs mt-2">
            Something went wrong. Please try again.
          </p>
        )}
      </form>
    );
  }
);

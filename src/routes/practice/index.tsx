import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { Link } from "@builder.io/qwik-city";

const articles = [
  {
    slug: "understanding-humic-complex",
    category: "Soil Biology",
    title: "Understanding the Humic Complex",
    excerpt:
      "Why humic and fulvic acids work better together than apart—and what that means for your soil.",
    image: "/images/soil-hands.png",
    date: "2025-01-15",
  },
  {
    slug: "seasonal-application-guide",
    category: "Application",
    title: "Seasonal Application Guide",
    excerpt:
      "When to apply, how much to use, and what to expect in your first growing season.",
    image: "/images/before-after.png",
    date: "2025-01-08",
  },
  {
    slug: "fertile-crescent-legacy",
    category: "History",
    title: "The Fertile Crescent Legacy",
    excerpt:
      "How ancient Anatolian agriculture shaped the soils that now shape our product.",
    image: "/images/amendment-scoop.png",
    date: "2025-01-01",
  },
  {
    slug: "soil-food-web",
    category: "Soil Biology",
    title: "The Soil Food Web",
    excerpt:
      "Understanding the complex ecosystem beneath your feet and how humic substances support it.",
    image: "/images/geological.png",
    date: "2024-12-20",
  },
  {
    slug: "leonardite-vs-compost",
    category: "Soil Biology",
    title: "Leonardite vs Compost",
    excerpt:
      "Both improve soil, but they work in fundamentally different ways. Here's what you need to know.",
    image: "/images/landscape.png",
    date: "2024-12-15",
  },
  {
    slug: "container-gardening-humic",
    category: "Application",
    title: "Humic Acids in Container Gardening",
    excerpt:
      "Container plants face unique challenges. Learn how to use KARA to keep potted plants thriving.",
    image: "/images/product-pouch.png",
    date: "2024-12-10",
  },
];

const categories = ["All", "Soil Biology", "Application", "History"];

export default component$(() => {
  return (
    <>
      {/* Header */}
      <section class="pt-32 pb-16 lg:pt-40 lg:pb-20 px-5 md:px-10 bg-anatolian-cream">
        <div class="max-w-4xl mx-auto text-center">
          <p class="text-xs tracking-[0.2em] uppercase text-copper mb-5">
            The Practice
          </p>
          <h1 class="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">
            Cultivate knowledge.
          </h1>
          <p class="text-lg text-warm-gray max-w-2xl mx-auto">
            Soil science, application guides, and the history of humic
            substances—everything you need to understand the earth beneath your
            feet.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section class="py-8 px-5 md:px-10 bg-anatolian-cream border-t border-b border-kara-black/10">
        <div class="max-w-6xl mx-auto flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <button
              key={category}
              class={[
                "px-6 py-2 text-xs tracking-widest uppercase transition-all",
                category === "All"
                  ? "bg-kara-black text-anatolian-cream"
                  : "text-warm-gray hover:text-kara-black",
              ]}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section class="py-16 lg:py-24 px-5 md:px-10 bg-anatolian-cream">
        <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/practice/${article.slug}`}
              class="group bg-white overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all no-underline"
            >
              <img
                src={article.image}
                alt={article.title}
                width={400}
                height={200}
                class="w-full h-48 object-cover"
              />
              <div class="p-6 lg:p-8">
                <div class="flex justify-between items-center mb-3">
                  <p class="text-[10px] tracking-[0.15em] uppercase text-copper">
                    {article.category}
                  </p>
                  <p class="text-[10px] text-light-gray">
                    {new Date(article.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <h3 class="font-serif text-xl mb-3 text-kara-black group-hover:text-copper transition-colors">
                  {article.title}
                </h3>
                <p class="text-sm text-warm-gray leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section class="py-20 px-5 md:px-10 bg-kara-black text-anatolian-cream">
        <div class="max-w-2xl mx-auto text-center">
          <h2 class="font-serif text-3xl mb-4">Get soil wisdom delivered</h2>
          <p class="text-[#aaa] mb-8">
            Seasonal insights on soil health, application tips, and the science
            of humic substances. No spam, just knowledge.
          </p>
          <form class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email"
              class="flex-1 bg-transparent border border-gray-700 px-4 py-3 text-sm text-anatolian-cream placeholder:text-gray-600 focus:outline-none focus:border-copper"
            />
            <button
              type="submit"
              class="bg-copper text-white px-8 py-3 text-xs tracking-widest uppercase hover:bg-terracotta transition-all"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
});

export const head: DocumentHead = {
  title: "The Practice | KARA",
  meta: [
    {
      name: "description",
      content:
        "Soil science, application guides, and the history of humic substances—everything you need to understand the earth beneath your feet.",
    },
  ],
};

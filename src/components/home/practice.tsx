import { component$ } from "@builder.io/qwik";
import { Link } from "@builder.io/qwik-city";

const articles = [
  {
    slug: "understanding-humic-complex",
    category: "Soil Biology",
    title: "Understanding the Humic Complex",
    excerpt:
      "Why humic and fulvic acids work better together than apart—and what that means for your soil.",
    image: "/images/soil-hands.png",
  },
  {
    slug: "seasonal-application-guide",
    category: "Application",
    title: "Seasonal Application Guide",
    excerpt:
      "When to apply, how much to use, and what to expect in your first growing season.",
    image: "/images/before-after.png",
  },
  {
    slug: "fertile-crescent-legacy",
    category: "History",
    title: "The Fertile Crescent Legacy",
    excerpt:
      "How ancient Anatolian agriculture shaped the soils that now shape our product.",
    image: "/images/amendment-scoop.png",
  },
];

export const PracticeSection = component$(() => {
  return (
    <section id="practice" class="bg-anatolian-cream py-24 lg:py-32 px-5 md:px-10">
      <div class="text-center mb-16">
        <p class="text-xs tracking-[0.2em] uppercase text-copper mb-5">
          The Practice
        </p>
        <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl">
          Cultivate knowledge.
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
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
              <p class="text-[10px] tracking-[0.15em] uppercase text-copper mb-3">
                {article.category}
              </p>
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

      <div class="text-center mt-12">
        <Link
          href="/practice"
          class="inline-block border border-kara-black text-kara-black px-10 py-4 text-sm tracking-[0.15em] uppercase hover:bg-kara-black hover:text-anatolian-cream transition-all no-underline"
        >
          View All Articles
        </Link>
      </div>
    </section>
  );
});

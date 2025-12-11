import { component$ } from "@builder.io/qwik";
import type { DocumentHead, StaticGenerateHandler } from "@builder.io/qwik-city";
import { useLocation, Link } from "@builder.io/qwik-city";

const articles: Record<
  string,
  {
    title: string;
    category: string;
    date: string;
    image: string;
    content: string[];
  }
> = {
  "understanding-humic-complex": {
    title: "Understanding the Humic Complex",
    category: "Soil Biology",
    date: "2025-01-15",
    image: "/images/soil-hands.png",
    content: [
      "Humic substances are the end product of organic matter decomposition—complex molecular structures that took millions of years to form. But not all humic substances are the same. The two most important components are humic acid and fulvic acid, and understanding their differences is key to understanding why KARA works the way it does.",
      "Humic acids are large molecules. They're too big to enter plant cells directly, so they work primarily in the soil matrix. They bind to clay particles and organic matter, improving soil structure. They hold onto nutrients and release them slowly over time. They're the long-term conditioners—the foundation builders.",
      "Fulvic acids are smaller. Small enough to penetrate plant cell walls and deliver nutrients directly where they're needed. They chelate minerals—wrapping around them in a way that makes them absorbable by plants. They're the immediate delivery system—the quick-response team.",
      "The magic happens when you combine them. Research from Virginia Tech found that plants treated with both humic and fulvic acids showed 50% more root mass than those treated with either component alone. The combination is more than the sum of its parts.",
      "This is why KARA uses a specific 5:2 ratio of humic to fulvic acids. It's not arbitrary—it's based on the natural ratio found in the highest-quality leonardite deposits, the ratio that has consistently shown the best results in field trials.",
      "When you apply KARA to your soil, the humic acids begin their slow work of conditioning and structure-building. Meanwhile, the fulvic acids immediately start chelating available minerals and delivering them to your plants. Short-term results with long-term benefits.",
    ],
  },
  "seasonal-application-guide": {
    title: "Seasonal Application Guide",
    category: "Application",
    date: "2025-01-08",
    image: "/images/before-after.png",
    content: [
      "Timing matters. While KARA can be applied at any time during the growing season, certain windows will give you better results. Here's how to plan your application schedule for maximum benefit.",
      "Spring is prime time. As soil temperatures rise above 50°F, soil biology wakes up. Bacteria and fungi become active, plants start pushing new growth, and nutrient cycling kicks into high gear. This is when your soil can make the best use of humic substances. Apply 1-2 lb per 100 square feet, worked into the top few inches of soil, before your main planting.",
      "Fall application has its own advantages. As plants go dormant, they redirect energy to root development. Adding humic substances in fall supports this underground growth and gives the material time to integrate with your soil before the next growing season. Apply at the same rate as spring, after harvest but before hard frost.",
      "Mid-season top-dressing works too. If you missed the spring window or want to give your plants a boost, you can apply KARA as a top dressing during the growing season. Use a lighter application—about half the spring rate—and water in thoroughly. Avoid applying during extreme heat.",
      "For container plants, the timing is more flexible. You can mix KARA into potting soil at any time, or top-dress established containers throughout the growing season. Start with 1 tablespoon per gallon of soil, and observe how your plants respond before adding more.",
      "In your first year, consider applying both spring and fall at full rates to build up your soil's humic content. After that, a single annual application—typically in spring—is usually sufficient to maintain the benefits.",
    ],
  },
  "fertile-crescent-legacy": {
    title: "The Fertile Crescent Legacy",
    category: "History",
    date: "2025-01-01",
    image: "/images/amendment-scoop.png",
    content: [
      "Ten thousand years ago, humans in the region we now call Anatolia made a discovery that would change the world: some soils were different. Darker. Richer. Plants grew taller in them. Seeds yielded more. This was kara toprak—black earth—and it would become the foundation of agriculture itself.",
      "The Fertile Crescent earned its name from this soil. Stretching from the Nile through modern-day Turkey, Syria, and Iraq, this arc of land contained some of the most productive agricultural soil on Earth. It was here that wheat was first domesticated, here that organized farming began, here that the first cities rose.",
      "What made this soil special? Part of the answer lies millions of years deeper than human history. The organic deposits that would become Anatolian leonardite were already ancient when the first farmers broke ground. These concentrated humic substances had been slowly enriching the topsoil, creating the dark, fertile conditions that early farmers recognized.",
      "The name KARA comes directly from this heritage. In Turkish, kara means black. You find it everywhere in the language of the land: kara toprak (black earth), Karadeniz (the Black Sea), countless village and family names that reference this essential color—the color of fertility, of richness, of the soil that gave life.",
      "Modern soil science has confirmed what ancient farmers knew intuitively. Humic substances are essential to soil health. They improve structure, increase nutrient availability, support beneficial biology, and help soil hold water. The black earth that built civilizations was black because of these substances.",
      "When you use KARA, you're connecting to this ten-thousand-year tradition. You're applying the same essential compounds that made the Fertile Crescent fertile. The methods have changed—we extract and concentrate now, rather than simply farming the fortunate ground—but the fundamental chemistry is unchanged. From the black earth, for the black earth.",
    ],
  },
  "soil-food-web": {
    title: "The Soil Food Web",
    category: "Soil Biology",
    date: "2024-12-20",
    image: "/images/geological.png",
    content: [
      "A teaspoon of healthy soil contains more organisms than there are people on Earth. Bacteria, fungi, protozoa, nematodes, arthropods—an entire ecosystem invisible to the naked eye, all working to cycle nutrients and build soil structure. This is the soil food web, and understanding it changes how you think about feeding your plants.",
      "Most gardeners focus on NPK—nitrogen, phosphorus, potassium—the big three nutrients that plants need in largest quantities. But plants can't actually use most of these nutrients directly. They need the soil food web to convert them into available forms.",
      "Here's how it works: organic matter falls to the ground. Bacteria and fungi begin breaking it down, absorbing nutrients into their bodies. Protozoa and nematodes eat the bacteria and fungi, releasing nutrients in their waste. Larger organisms eat smaller ones, and nutrients keep cycling, becoming more and more available to plants at each step.",
      "Humic substances play a crucial role in this web. They're a food source for bacteria and fungi—carbon compounds that microorganisms can metabolize. When you add KARA to your soil, you're not directly feeding your plants. You're feeding the organisms that feed your plants. It's a more indirect approach, but it's how natural systems work.",
      "Humic substances also create habitat. Their complex molecular structure provides surfaces for bacteria to colonize, spaces for fungal hyphae to grow through. They help soil particles stick together into aggregates, creating the pore spaces that organisms need to move and breathe.",
      "This is why synthetic fertilizers and humic substances work so differently. Synthetic fertilizers bypass the soil food web, delivering nutrients directly to plants in water-soluble forms. It works, but it doesn't build soil. Humic substances take the long way, strengthening the living systems that make soil fertile for generations.",
    ],
  },
  "leonardite-vs-compost": {
    title: "Leonardite vs Compost",
    category: "Soil Biology",
    date: "2024-12-15",
    image: "/images/landscape.png",
    content: [
      "Both leonardite and compost improve soil. Both add organic matter. Both support biological activity. So why would you use one over the other? The answer lies in understanding what each material actually is, and what it does in your soil.",
      "Compost is organic matter in the early stages of decomposition. It's recent—made from plant material that was alive months or years ago. It still contains recognizable components: partially broken down leaves, stems, food scraps. It's rich in nutrients and teeming with active biology.",
      "Leonardite is organic matter at the end of decomposition—the end that took 70 million years to reach. The original plant material is long gone, transformed by geological pressure into stable humic compounds. It doesn't add many nutrients directly, but it dramatically changes how your soil handles the nutrients you do add.",
      "Think of it this way: compost is food for your soil. Leonardite is infrastructure. Compost feeds the biology and adds nutrients that get used up and need to be replaced. Leonardite builds the systems that make your soil function better, and those systems persist for years.",
      "The best approach usually involves both. Compost provides the raw materials—carbon, nitrogen, the full spectrum of nutrients. Leonardite-derived humic substances (like KARA) optimize how those materials are stored, cycled, and made available to plants.",
      "If you had to choose one, compost is more universally useful—it provides both material and function. But if your soil is already reasonably fertile and you want to maximize its potential, or if you're working with poor soil that doesn't seem to respond well to compost alone, humic substances can provide the missing piece.",
    ],
  },
  "container-gardening-humic": {
    title: "Humic Acids in Container Gardening",
    category: "Application",
    date: "2024-12-10",
    image: "/images/product-pouch.png",
    content: [
      "Container plants face challenges that garden plants don't. Limited root space. No connection to the larger soil ecosystem. Frequent watering that leaches nutrients. Poor drainage or soil compaction. Humic substances address several of these issues directly.",
      "The biggest benefit in containers is water management. Humic substances can hold up to 20 times their weight in water, acting like tiny sponges throughout your potting mix. This means more consistent moisture between waterings—critical for containers that can dry out quickly.",
      "But it's not just about holding water; it's about holding the right amount. Humic substances also improve drainage in heavy mixes and aeration in compacted ones. They help create the structure that allows roots to breathe while still accessing moisture.",
      "Nutrient retention is equally important. When you water a container, nutrients wash out the drainage holes. Humic acids bind to nutrients—especially positively charged ones like calcium, magnesium, and potassium—holding them in the root zone until plants need them. You get more value from every fertilizer application.",
      "For new containers, mix 1 tablespoon of KARA per gallon of potting soil before planting. For established containers, top-dress with a teaspoon per gallon of soil volume and water in. You can apply every few months during the growing season.",
      "One caution: more isn't always better in containers. The confined space means you need to be more precise with amendments. Start with the recommended rates, observe your plants for a full season, and adjust from there. Container gardening is always about finding balance in a limited space.",
    ],
  },
};

export default component$(() => {
  const loc = useLocation();
  const slug = loc.params.slug;
  const article = articles[slug];

  if (!article) {
    return (
      <section class="pt-32 pb-20 lg:pt-40 lg:pb-28 px-5 md:px-10 bg-anatolian-cream min-h-screen">
        <div class="max-w-3xl mx-auto text-center">
          <h1 class="font-serif text-4xl mb-6">Article not found</h1>
          <p class="text-warm-gray mb-8">
            The article you're looking for doesn't exist.
          </p>
          <Link
            href="/practice"
            class="inline-block bg-kara-black text-anatolian-cream px-8 py-4 text-sm tracking-widest uppercase hover:bg-copper transition-all no-underline"
          >
            Back to Practice
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Article Header */}
      <section class="pt-32 pb-8 lg:pt-40 lg:pb-12 px-5 md:px-10 bg-anatolian-cream">
        <div class="max-w-3xl mx-auto">
          <Link
            href="/practice"
            class="inline-flex items-center gap-2 text-warm-gray hover:text-copper transition-colors text-sm mb-8 no-underline"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-4 h-4"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
            Back to Practice
          </Link>

          <p class="text-xs tracking-[0.2em] uppercase text-copper mb-4">
            {article.category}
          </p>
          <h1 class="font-serif text-3xl md:text-4xl lg:text-5xl mb-6">
            {article.title}
          </h1>
          <p class="text-light-gray text-sm">
            {new Date(article.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>
      </section>

      {/* Featured Image */}
      <section class="px-5 md:px-10 bg-anatolian-cream">
        <div class="max-w-4xl mx-auto">
          <img
            src={article.image}
            alt={article.title}
            width={900}
            height={500}
            class="w-full h-64 md:h-96 object-cover"
          />
        </div>
      </section>

      {/* Article Content */}
      <section class="py-16 lg:py-20 px-5 md:px-10 bg-anatolian-cream">
        <div class="max-w-3xl mx-auto">
          <div class="space-y-6">
            {article.content.map((paragraph, index) => (
              <p key={index} class="text-warm-gray leading-relaxed text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section class="py-16 px-5 md:px-10 bg-[#f8f6f2]">
        <div class="max-w-3xl mx-auto text-center">
          <h2 class="font-serif text-2xl md:text-3xl mb-4">
            Ready to try KARA?
          </h2>
          <p class="text-warm-gray mb-8">
            Experience the difference that 70 million years makes.
          </p>
          <Link
            href="/product"
            class="inline-block bg-kara-black text-anatolian-cream px-10 py-4 text-sm tracking-widest uppercase hover:bg-copper transition-all no-underline"
          >
            Shop Now
          </Link>
        </div>
      </section>
    </>
  );
});

export const onStaticGenerate: StaticGenerateHandler = async () => {
  return {
    params: Object.keys(articles).map((slug) => ({ slug })),
  };
};

export const head: DocumentHead = ({ params }) => {
  const article = articles[params.slug];
  return {
    title: article ? `${article.title} | KARA` : "Article Not Found | KARA",
    meta: [
      {
        name: "description",
        content: article
          ? article.content[0].substring(0, 160) + "..."
          : "Article not found",
      },
    ],
  };
};

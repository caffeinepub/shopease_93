import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const CATEGORIES = [
  {
    name: "Electronics",
    description: "Gadgets & Devices",
    gradient: "from-blue-500 to-indigo-600",
    emoji: "💻",
  },
  {
    name: "Clothing",
    description: "Fashion & Apparel",
    gradient: "from-rose-400 to-pink-600",
    emoji: "👗",
  },
  {
    name: "Footwear",
    description: "Shoes & Sneakers",
    gradient: "from-amber-400 to-orange-500",
    emoji: "👟",
  },
  {
    name: "Accessories",
    description: "Bags, Watches & More",
    gradient: "from-teal-400 to-emerald-500",
    emoji: "⌚",
  },
];

interface CategorySectionProps {
  onCategorySelect: (cat: string) => void;
}

export function CategorySection({ onCategorySelect }: CategorySectionProps) {
  const handleClick = (cat: string) => {
    onCategorySelect(cat);
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-muted py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold uppercase tracking-wide text-foreground mb-8">
          Trending Categories
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat, i) => (
            <motion.button
              key={cat.name}
              onClick={() => handleClick(cat.name)}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className={`relative overflow-hidden rounded-2xl p-6 text-left bg-gradient-to-br ${cat.gradient} group cursor-pointer shadow-md hover:shadow-xl transition-shadow`}
              data-ocid={`category.${cat.name.toLowerCase()}.button`}
            >
              <div className="text-4xl mb-3">{cat.emoji}</div>
              <h3 className="text-white font-bold text-lg">{cat.name}</h3>
              <p className="text-white/80 text-sm">{cat.description}</p>
              <div className="mt-4 flex items-center gap-1 text-white/90 text-xs font-semibold">
                Shop Now <ArrowRight className="w-3 h-3" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

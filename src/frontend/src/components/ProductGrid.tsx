import { Skeleton } from "@/components/ui/skeleton";
import type { Product } from "../backend.d";
import { useProducts } from "../hooks/useQueries";
import { ProductCard } from "./ProductCard";

const CATEGORIES = [
  "All",
  "Electronics",
  "Clothing",
  "Footwear",
  "Accessories",
];
const SKELETON_KEYS = ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6", "sk7", "sk8"];

interface ProductGridProps {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  onCartOpen: () => void;
}

export function ProductGrid({
  activeCategory,
  onCategoryChange,
  onCartOpen,
}: ProductGridProps) {
  const { data: products = [], isLoading } = useProducts();

  const filtered: Product[] =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section
      id="products"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <h2 className="text-2xl font-bold uppercase tracking-wide text-foreground">
          Featured Products
        </h2>
        {/* Filter pills */}
        <div className="flex flex-wrap gap-2" data-ocid="product.tab">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryChange(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-foreground text-white"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
              data-ocid={`product.filter.${cat.toLowerCase()}.tab`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          data-ocid="product.loading_state"
        >
          {SKELETON_KEYS.map((key) => (
            <div
              key={key}
              className="rounded-xl border border-border overflow-hidden"
            >
              <Skeleton className="h-52 w-full" />
              <div className="p-4 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-9 w-full mt-2" />
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="text-center py-20 text-muted-foreground"
          data-ocid="product.empty_state"
        >
          <p className="text-lg font-medium">
            No products found in this category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product, i) => (
            <ProductCard
              key={String(product.id)}
              product={product}
              index={i}
              onCartOpen={onCartOpen}
            />
          ))}
        </div>
      )}
    </section>
  );
}

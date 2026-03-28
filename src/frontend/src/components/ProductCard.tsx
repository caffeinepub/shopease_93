import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Product } from "../backend.d";
import { useAddToCart } from "../hooks/useQueries";

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

interface ProductCardProps {
  product: Product;
  index: number;
  onCartOpen: () => void;
}

export function ProductCard({ product, index, onCartOpen }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const addToCart = useAddToCart();

  const imageUrl = `https://picsum.photos/seed/${encodeURIComponent(product.name)}/400/400`;

  const handleAddToCart = async () => {
    try {
      await addToCart.mutateAsync({ productId: product.id, quantity: 1n });
      toast.success(`${product.name} added to cart!`);
      onCartOpen();
    } catch {
      toast.error("Failed to add to cart");
    }
  };

  const stars = Math.round(product.rating);
  const priceInRupees = Math.round(product.price * 83);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="bg-white rounded-xl border border-border shadow-card overflow-hidden group hover:shadow-lg transition-shadow"
      data-ocid={`product.item.${index + 1}`}
    >
      <div className="relative overflow-hidden">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {product.isNew && (
          <Badge className="absolute top-2 left-2 bg-brand text-white text-xs font-semibold border-0">
            NEW
          </Badge>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="text-white font-semibold text-sm bg-black/60 px-3 py-1 rounded-full">
              Out of Stock
            </span>
          </div>
        )}
        <button
          type="button"
          onClick={() => setWishlisted(!wishlisted)}
          className="absolute top-2 right-2 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-colors shadow-sm"
          aria-label="Add to wishlist"
          data-ocid={`product.toggle.${index + 1}`}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              wishlisted ? "fill-red-500 text-red-500" : "text-muted-foreground"
            }`}
          />
        </button>
      </div>

      <div className="p-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
          {product.category}
        </p>
        <h3 className="font-semibold text-foreground text-sm leading-tight mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {STAR_KEYS.map((key, i) => (
            <Star
              key={key}
              className={`w-3.5 h-3.5 ${
                i < stars ? "fill-star text-star" : "fill-muted text-muted"
              }`}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">
            ({Number(product.reviewCount)})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-lg font-bold text-foreground">
            ₹{priceInRupees.toLocaleString("en-IN")}
          </span>
        </div>

        <Button
          onClick={handleAddToCart}
          disabled={!product.inStock || addToCart.isPending}
          className="w-full bg-foreground hover:bg-foreground/80 text-white font-semibold text-sm h-9 rounded-lg transition-all"
          data-ocid={`product.primary_button.${index + 1}`}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          {addToCart.isPending ? "Adding..." : "Add to Cart"}
        </Button>
      </div>
    </motion.div>
  );
}

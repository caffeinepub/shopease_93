import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onShopNow: () => void;
}

export function Hero({ onShopNow }: HeroProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl mx-4 sm:mx-6 lg:mx-8 my-6">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-teal-800 via-teal-600 to-emerald-400" />
      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Dark left overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-8 py-20 sm:py-28 lg:py-32">
        <motion.div
          className="max-w-xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-block bg-brand/80 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
            New Season
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
            Upgrade Your
            <br />
            <span
              className="text-brand"
              style={{ textShadow: "0 0 40px rgba(31,190,139,0.6)" }}
            >
              Style
            </span>
          </h1>
          <p className="text-white/80 text-lg mb-8 leading-relaxed">
            Discover thousands of curated products. Free shipping on orders over
            $50.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={onShopNow}
              className="bg-brand hover:bg-brand-dark text-white font-semibold px-8 py-3 h-auto rounded-full transition-all"
              data-ocid="hero.primary_button"
            >
              Shop Now <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              className="border-white/60 text-white hover:bg-white/10 hover:text-white font-semibold px-8 py-3 h-auto rounded-full"
              data-ocid="hero.secondary_button"
            >
              View Sale
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

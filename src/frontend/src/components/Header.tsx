import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, ShoppingCart, Zap } from "lucide-react";
import { useCart } from "../hooks/useQueries";

const NAV_LINKS = [
  "New Arrivals",
  "Electronics",
  "Clothing",
  "Footwear",
  "Accessories",
  "Sale",
];

interface HeaderProps {
  onCartOpen: () => void;
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
}

export function Header({
  onCartOpen,
  activeCategory: _activeCategory,
  onCategoryChange,
}: HeaderProps) {
  const { data: cartItems = [] } = useCart();
  const cartCount = cartItems.reduce(
    (sum, item) => sum + Number(item.quantity),
    0,
  );

  const handleNavClick = (link: string) => {
    const categoryMap: Record<string, string> = {
      "New Arrivals": "All",
      Electronics: "Electronics",
      Clothing: "Clothing",
      Footwear: "Footwear",
      Accessories: "Accessories",
      Sale: "All",
    };
    onCategoryChange(categoryMap[link] || "All");
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Notification strip */}
      <div className="bg-brand text-white text-xs py-2 text-center font-medium tracking-wide">
        🎉 Free shipping on orders over $50 — Limited time offer!
      </div>
      {/* Main header */}
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">
                ShopEase
              </span>
            </div>

            {/* Nav */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map((link) => (
                <button
                  key={link}
                  type="button"
                  data-ocid={`nav.${link.toLowerCase().replace(" ", "_")}.link`}
                  onClick={() => handleNavClick(link)}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    link === "Sale"
                      ? "text-red-500 hover:text-red-600"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {link}
                </button>
              ))}
            </nav>

            {/* Right controls */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Search"
                data-ocid="header.search_input"
              >
                <Search className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={onCartOpen}
                aria-label="Open cart"
                data-ocid="header.cart.button"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] bg-brand text-white border-0 rounded-full">
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import {
  useCart,
  useCartTotal,
  useClearCart,
  useRemoveFromCart,
  useUpdateCartQuantity,
} from "../hooks/useQueries";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { data: cartItems = [], isLoading } = useCart();
  const { data: cartTotal = 0 } = useCartTotal();
  const removeFromCart = useRemoveFromCart();
  const updateQty = useUpdateCartQuantity();
  const clearCart = useClearCart();

  const cartTotalInRupees = Math.round(cartTotal * 83);

  const handleRemove = async (productId: bigint, name: string) => {
    try {
      await removeFromCart.mutateAsync(productId);
      toast.success(`${name} removed from cart`);
    } catch {
      toast.error("Failed to remove item");
    }
  };

  const handleQtyChange = async (
    productId: bigint,
    currentQty: bigint,
    delta: number,
  ) => {
    const newQty = currentQty + BigInt(delta);
    if (newQty <= 0n) {
      await removeFromCart.mutateAsync(productId);
    } else {
      await updateQty.mutateAsync({ productId, quantity: newQty });
    }
  };

  const handleClear = async () => {
    try {
      await clearCart.mutateAsync();
      toast.success("Cart cleared");
    } catch {
      toast.error("Failed to clear cart");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50"
            onClick={onClose}
            data-ocid="cart.modal"
          />
          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
            data-ocid="cart.sheet"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-brand" />
                <h2 className="text-lg font-bold text-foreground">Your Cart</h2>
                {cartItems.length > 0 && (
                  <span className="bg-brand text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                    {cartItems.reduce((s, i) => s + Number(i.quantity), 0)}
                  </span>
                )}
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                data-ocid="cart.close_button"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Items */}
            {isLoading ? (
              <div
                className="flex-1 flex items-center justify-center"
                data-ocid="cart.loading_state"
              >
                <p className="text-muted-foreground">Loading cart...</p>
              </div>
            ) : cartItems.length === 0 ? (
              <div
                className="flex-1 flex flex-col items-center justify-center gap-4 px-6"
                data-ocid="cart.empty_state"
              >
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground font-medium">
                  Your cart is empty
                </p>
                <Button
                  onClick={onClose}
                  className="bg-brand hover:bg-brand-dark text-white"
                  data-ocid="cart.primary_button"
                >
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <ScrollArea className="flex-1 px-6 py-4">
                <div className="space-y-4">
                  {cartItems.map((item, i) => (
                    <div
                      key={String(item.product.id)}
                      className="flex gap-3"
                      data-ocid={`cart.item.${i + 1}`}
                    >
                      <img
                        src={`https://picsum.photos/seed/${encodeURIComponent(item.product.name)}/80/80`}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-lg border border-border shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-foreground truncate">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-muted-foreground mb-2">
                          {item.product.category}
                        </p>
                        <p className="text-brand font-bold">
                          ₹
                          {Math.round(item.product.price * 83).toLocaleString(
                            "en-IN",
                          )}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            type="button"
                            onClick={() =>
                              handleQtyChange(
                                item.product.id,
                                item.quantity,
                                -1,
                              )
                            }
                            className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                            data-ocid={`cart.secondary_button.${i + 1}`}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold">
                            {Number(item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleQtyChange(item.product.id, item.quantity, 1)
                            }
                            className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                            data-ocid={`cart.primary_button.${i + 1}`}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleRemove(item.product.id, item.product.name)
                            }
                            className="ml-auto text-muted-foreground hover:text-destructive transition-colors"
                            aria-label="Remove item"
                            data-ocid={`cart.delete_button.${i + 1}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-border px-6 py-4 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-bold text-lg text-foreground">
                    ₹{cartTotalInRupees.toLocaleString("en-IN")}
                  </span>
                </div>
                <Separator />
                <Button
                  className="w-full bg-brand hover:bg-brand-dark text-white font-bold h-11 rounded-xl"
                  data-ocid="cart.submit_button"
                >
                  Checkout — ₹{cartTotalInRupees.toLocaleString("en-IN")}
                </Button>
                <Button
                  variant="ghost"
                  className="w-full text-muted-foreground hover:text-destructive text-sm"
                  onClick={handleClear}
                  data-ocid="cart.delete_button"
                >
                  Clear Cart
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

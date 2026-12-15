import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatNgn } from '../data/catalog';
import EditorialImage from './EditorialImage';

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, clearCart, subtotalNgn } =
    useCart();
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderRef, setOrderRef] = useState<string | null>(null);

  const handleConfirmOrder = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    const refCode = `DC-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(refCode);
    clearCart();
    setCustomerName('');
    setCustomerPhone('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setOrderRef(null);
              setIsOpen(false);
            }}
            className="fixed inset-0 z-50 bg-black/55"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-surface border-l border-hairline shadow-2xl flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
          >
            <div className="px-6 py-5 border-b border-hairline flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-gold" />
                <h2 className="font-display text-lg font-semibold text-primary">
                  Your Atelier Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOrderRef(null);
                  setIsOpen(false);
                }}
                aria-label="Close shopping bag"
                className="w-9 h-9 rounded-full border border-hairline flex items-center justify-center text-primary hover:border-current cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {orderRef ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-studio border border-hairline flex items-center justify-center mx-auto text-gold">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-primary">
                    Order #{orderRef} Confirmed
                  </h3>
                  <p className="text-sm text-secondary max-w-xs mx-auto leading-relaxed">
                    Our Lagos tailoring concierge will contact you shortly to finalize measurements and express delivery.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setOrderRef(null);
                      setIsOpen(false);
                    }}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#111113] text-white dark:bg-[#F4F4F6] dark:text-[#09090B] text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <p className="font-display text-lg text-primary">Your bag is empty</p>
                  <p className="text-sm text-muted">
                    Select any signature collection or featured piece to begin your order.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="flex gap-4 p-3 rounded-xl bg-canvas border border-hairline"
                  >
                    <div className="w-20 h-24 rounded-lg overflow-hidden bg-studio shrink-0">
                      <EditorialImage src={item.image} alt={item.name} className="object-top" />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-semibold text-primary truncate">
                            {item.name}
                          </h4>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id, item.size)}
                            aria-label={`Remove ${item.name}`}
                            className="text-muted hover:text-primary cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-muted mt-0.5">
                          {item.category} · Size {item.size}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center gap-2 border border-hairline rounded-full px-2 py-0.5 bg-surface">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.size, -1)}
                            aria-label="Decrease quantity"
                            className="p-1 text-primary cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-semibold tabular-nums w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.size, 1)}
                            aria-label="Increase quantity"
                            className="p-1 text-primary cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-primary tabular-nums">
                          {formatNgn(item.priceNgn * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && !orderRef && (
              <form
                onSubmit={handleConfirmOrder}
                className="p-6 border-t border-hairline bg-studio space-y-3"
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="text-secondary">Subtotal (Complimentary Delivery)</span>
                  <span className="font-semibold text-lg text-primary tabular-nums">
                    {formatNgn(subtotalNgn)}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full Name"
                    aria-label="Full Name"
                    className="px-3.5 py-2.5 rounded-lg bg-surface border border-hairline text-xs text-primary placeholder:text-muted focus:outline-none focus:border-current"
                  />
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Phone / WhatsApp"
                    aria-label="Phone or WhatsApp number"
                    className="px-3.5 py-2.5 rounded-lg bg-surface border border-hairline text-xs text-primary placeholder:text-muted focus:outline-none focus:border-current"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#111113] text-white dark:bg-[#F4F4F6] dark:text-[#09090B] text-xs font-semibold uppercase tracking-[0.16em] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Confirm Bespoke Order
                </button>
              </form>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

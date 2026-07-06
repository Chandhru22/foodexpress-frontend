import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import Skeleton from 'react-loading-skeleton';

import { fetchCart, updateCartItem, removeCartItem, clearCart } from '@redux/slices/cartSlice';
import Button from '@components/ui/Button';
import ErrorState from '@components/common/ErrorState';
import { ROUTES } from '@constants/routePaths';

const DELIVERY_FEE = 40; // mirrors orders/serializers.py DELIVERY_FEE — keep in sync with the backend

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, totalItems, totalPrice, status, error } = useSelector((state) => state.cart);
  const isLoading = status === 'loading' || status === 'idle';
  const isFailed = status === 'failed';

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const handleQuantityChange = (item, nextQuantity) => {
    if (nextQuantity < 1) return;
    dispatch(updateCartItem({ id: item.id, quantity: nextQuantity }));
  };

  const handleRemove = (item) => {
    dispatch(removeCartItem(item.id)).then((res) => {
      if (removeCartItem.fulfilled.match(res)) toast.success(`${item.name} removed from cart`);
    });
  };

  const handleClearCart = () => {
    dispatch(clearCart()).then((res) => {
      if (clearCart.fulfilled.match(res)) toast.success('Cart cleared');
    });
  };

  const handleCheckout = () => navigate(ROUTES.CHECKOUT_ADDRESS);

  const grandTotal = totalPrice + (totalItems > 0 ? DELIVERY_FEE : 0);

  return (
    <>
      <Helmet>
        <title>Your Cart — Food Express</title>
      </Helmet>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-extrabold text-secondary">Your Cart</h1>

        {isLoading && (
          <div className="mt-6 space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} height={96} borderRadius={16} />
            ))}
          </div>
        )}

        {isFailed && (
          <div className="mt-6">
            <ErrorState
              title="Couldn't load your cart"
              message={error || 'Please check your connection and try again.'}
              onRetry={() => dispatch(fetchCart())}
            />
          </div>
        )}

        {!isLoading && !isFailed && items.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-16 flex flex-col items-center gap-4 text-center"
          >
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary-light text-primary">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h2 className="text-lg font-bold text-secondary">Your cart is empty</h2>
            <p className="max-w-xs text-sm text-secondary/50">
              Looks like you haven't added anything yet. Let's fix that.
            </p>
            <Link to={ROUTES.PRODUCT_LIST}>
              <Button>Browse products</Button>
            </Link>
          </motion.div>
        )}

        {!isLoading && !isFailed && items.length > 0 && (
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_320px]">
            {/* Items */}
            <div>
              <div className="flex items-center justify-between">
                <p className="text-sm text-secondary/50">{totalItems} item{totalItems === 1 ? '' : 's'}</p>
                <button onClick={handleClearCart} className="text-sm font-semibold text-danger hover:underline">
                  Clear cart
                </button>
              </div>

              <div className="mt-4 space-y-3">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm font-semibold text-secondary">{item.name}</h3>
                        <p className="mt-1 text-sm font-bold text-secondary">₹{item.price}</p>
                      </div>

                      <div className="flex items-center gap-2 rounded-full border border-slate-200 px-1 py-1">
                        <button
                          onClick={() => handleQuantityChange(item, item.quantity - 1)}
                          className="grid h-7 w-7 place-items-center rounded-full text-secondary/60 hover:bg-secondary/5"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-5 text-center text-sm font-semibold text-secondary">{item.quantity}</span>
                        <button
                          onClick={() => handleQuantityChange(item, item.quantity + 1)}
                          className="grid h-7 w-7 place-items-center rounded-full text-secondary/60 hover:bg-secondary/5"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <p className="w-16 shrink-0 text-right text-sm font-bold text-secondary">₹{item.subtotal}</p>

                      <button
                        onClick={() => handleRemove(item)}
                        aria-label="Remove item"
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-secondary/40 hover:bg-danger/10 hover:text-danger"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Order summary */}
            <div className="h-fit rounded-2xl border border-slate-100 bg-white p-5 lg:sticky lg:top-20">
              <h2 className="text-sm font-bold text-secondary">Order Summary</h2>
              <div className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between text-secondary/60">
                  <span>Subtotal</span>
                  <span>₹{totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-secondary/60">
                  <span>Delivery fee</span>
                  <span>₹{DELIVERY_FEE.toFixed(2)}</span>
                </div>
                <div className="my-2 h-px bg-slate-100" />
                <div className="flex justify-between text-base font-bold text-secondary">
                  <span>Total</span>
                  <span>₹{grandTotal.toFixed(2)}</span>
                </div>
              </div>
              <Button fullWidth className="mt-5" onClick={handleCheckout} icon={ArrowRight}>
                Proceed to Checkout
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

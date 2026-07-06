import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { CreditCard, Smartphone, Landmark, Banknote, ShieldCheck } from 'lucide-react';

import { fetchCart } from '@redux/slices/cartSlice';
import { placeOrder, setPaymentMethod, resetCheckout } from '@redux/slices/checkoutSlice';
import Button from '@components/ui/Button';
import { ROUTES } from '@constants/routePaths';
import { cn } from '@utils/cn';

const DELIVERY_FEE = 40;

const PAYMENT_METHODS = [
  { value: 'card', label: 'Credit / Debit Card', icon: CreditCard },
  { value: 'upi', label: 'UPI', icon: Smartphone },
  { value: 'netbanking', label: 'Net Banking', icon: Landmark },
  { value: 'cod', label: 'Cash on Delivery', icon: Banknote },
];

export default function CheckoutPaymentPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isPlacing, setIsPlacing] = useState(false);

  const { items, totalPrice } = useSelector((state) => state.cart);
  const { selectedAddressId, paymentMethod } = useSelector((state) => state.checkout);

  const grandTotal = totalPrice + (items.length > 0 ? DELIVERY_FEE : 0);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  useEffect(() => {
    // Guard: can't pay without having gone through the address step first
    if (!selectedAddressId) {
      navigate(ROUTES.CHECKOUT_ADDRESS, { replace: true });
    }
  }, [selectedAddressId, navigate]);

  const handlePlaceOrder = async () => {
    setIsPlacing(true);
    const result = await dispatch(
      placeOrder({ address: selectedAddressId, paymentMethod, notes: '' })
    );
    setIsPlacing(false);

    if (placeOrder.fulfilled.match(result)) {
      const order = result.payload;
      dispatch(resetCheckout());
      navigate(ROUTES.ORDER_SUCCESS(order.id));
    } else {
      toast.error(result.payload || 'Payment failed. Please try again.');
      navigate(ROUTES.PAYMENT_FAILED);
    }
  };

  return (
    <>
      <Helmet>
        <title>Checkout — Payment — Food Express</title>
      </Helmet>

      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-extrabold text-secondary">Payment Method</h1>
        <p className="mt-1 text-sm text-secondary/50">Choose how you'd like to pay for your order.</p>

        <div className="mt-6 space-y-2.5">
          {PAYMENT_METHODS.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              onClick={() => dispatch(setPaymentMethod(value))}
              className={cn(
                'flex w-full items-center gap-3 rounded-2xl border-2 bg-white p-4 text-left transition',
                paymentMethod === value ? 'border-primary' : 'border-slate-100 hover:border-slate-200'
              )}
            >
              <div className={cn(
                'grid h-10 w-10 place-items-center rounded-xl',
                paymentMethod === value ? 'bg-primary-light text-primary' : 'bg-secondary/5 text-secondary/40'
              )}>
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-sm font-semibold text-secondary">{label}</span>
              <span
                className={cn(
                  'ml-auto h-5 w-5 rounded-full border-2',
                  paymentMethod === value ? 'border-primary bg-primary' : 'border-slate-300'
                )}
              />
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-5">
          <h2 className="text-sm font-bold text-secondary">Order Summary</h2>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between text-secondary/60">
              <span>Subtotal ({items.length} item{items.length === 1 ? '' : 's'})</span>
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
        </div>

        <p className="mt-4 flex items-center gap-2 text-xs text-secondary/40">
          <ShieldCheck className="h-4 w-4" /> Your payment information is encrypted and secure.
        </p>

        <Button fullWidth className="mt-6" onClick={handlePlaceOrder} isLoading={isPlacing} disabled={items.length === 0}>
          {paymentMethod === 'cod' ? 'Place Order' : `Pay ₹${grandTotal.toFixed(2)}`}
        </Button>
      </div>
    </>
  );
}

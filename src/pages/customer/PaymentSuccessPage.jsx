import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import Button from '@components/ui/Button';
import { ROUTES } from '@constants/routePaths';

/**
 * Generic payment-success landing page — used as a fallback destination
 * for payment gateway redirects that don't carry an order id in the URL.
 * The primary post-checkout flow routes straight to OrderSuccessPage
 * (which shows order-specific details); this page covers any external
 * redirect scenario a real gateway integration might add later.
 */
export default function PaymentSuccessPage() {
  return (
    <>
      <Helmet>
        <title>Payment Successful — Food Express</title>
      </Helmet>
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center sm:px-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12 }}
          className="grid h-16 w-16 place-items-center rounded-full bg-success-light text-success"
        >
          <CheckCircle2 className="h-9 w-9" />
        </motion.div>
        <h1 className="mt-5 text-2xl font-extrabold text-secondary">Payment Successful</h1>
        <p className="mt-2 text-sm text-secondary/50">Your payment has been processed. Check your orders for details.</p>
        <Link to={ROUTES.ORDERS} className="mt-6">
          <Button>View My Orders</Button>
        </Link>
      </div>
    </>
  );
}

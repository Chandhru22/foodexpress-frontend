import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { XCircle } from 'lucide-react';
import Button from '@components/ui/Button';
import { ROUTES } from '@constants/routePaths';

export default function PaymentFailedPage() {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Payment Failed — Food Express</title>
      </Helmet>
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center sm:px-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12 }}
          className="grid h-16 w-16 place-items-center rounded-full bg-danger-light text-danger"
        >
          <XCircle className="h-9 w-9" />
        </motion.div>
        <h1 className="mt-5 text-2xl font-extrabold text-secondary">Payment Failed</h1>
        <p className="mt-2 text-sm text-secondary/50">
          We couldn't process your payment. Your cart has been preserved — please try again.
        </p>
        <div className="mt-6 flex gap-3">
          <Button onClick={() => navigate(ROUTES.CHECKOUT_PAYMENT)}>Try Again</Button>
          <Link to={ROUTES.CART}>
            <Button variant="outline">Back to Cart</Button>
          </Link>
        </div>
      </div>
    </>
  );
}

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { CheckCircle2, Package, MapPin } from 'lucide-react';
import Skeleton from 'react-loading-skeleton';

import { fetchOrderDetail } from '@redux/slices/ordersSlice';
import Button from '@components/ui/Button';
import ErrorState from '@components/common/ErrorState';
import { ROUTES } from '@constants/routePaths';

export default function OrderSuccessPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { current: order, status, error } = useSelector((state) => state.orders);
  const isLoading = status === 'loading' || status === 'idle';

  useEffect(() => {
    dispatch(fetchOrderDetail(id));
  }, [dispatch, id]);

  return (
    <>
      <Helmet>
        <title>Order Confirmed — Food Express</title>
      </Helmet>

      <div className="mx-auto max-w-xl px-4 py-12 sm:px-6 lg:px-8">
        {isLoading && <Skeleton height={300} borderRadius={24} />}

        {status === 'failed' && (
          <ErrorState title="Couldn't load your order" message={error} onRetry={() => dispatch(fetchOrderDetail(id))} />
        )}

        {order && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-slate-100 bg-white p-8 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.15 }}
              className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success-light text-success"
            >
              <CheckCircle2 className="h-9 w-9" />
            </motion.div>

            <h1 className="mt-5 text-2xl font-extrabold text-secondary">Order Confirmed!</h1>
            <p className="mt-1 text-sm text-secondary/50">
              Your order <span className="font-semibold text-secondary">{order.order_number}</span> has been placed successfully.
            </p>

            <div className="mt-6 space-y-3 rounded-2xl bg-bg p-4 text-left">
              <div className="flex items-center gap-2 text-sm font-semibold text-secondary">
                <Package className="h-4 w-4 text-primary" /> {order.items.length} item{order.items.length === 1 ? '' : 's'} · ₹{order.total_amount}
              </div>
              <div className="flex items-start gap-2 text-sm text-secondary/60">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{order.address_line1}, {order.city}, {order.state} {order.postal_code}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
              <Link to={ROUTES.ORDER_TRACKING(order.id)} className="flex-1">
                <Button fullWidth>Track Order</Button>
              </Link>
              <Link to={ROUTES.PRODUCT_LIST} className="flex-1">
                <Button fullWidth variant="outline">Continue Shopping</Button>
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </>
  );
}

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Clock, ChefHat, Bike, PackageCheck, XCircle, CreditCard } from 'lucide-react';
import Skeleton from 'react-loading-skeleton';

import { fetchOrderTracking } from '@redux/slices/ordersSlice';
import ErrorState from '@components/common/ErrorState';
import Button from '@components/ui/Button';
import { ROUTES } from '@constants/routePaths';
import { cn } from '@utils/cn';

const STATUS_STEPS = [
  { key: 'pending', label: 'Order Placed', icon: CreditCard },
  { key: 'confirmed', label: 'Confirmed', icon: Clock },
  { key: 'preparing', label: 'Preparing', icon: ChefHat },
  { key: 'out_for_delivery', label: 'Out for Delivery', icon: Bike },
  { key: 'delivered', label: 'Delivered', icon: PackageCheck },
];

const ACTIVE_STATUSES = ['pending', 'confirmed', 'preparing', 'out_for_delivery'];

export default function OrderTrackingPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { tracking, status, error } = useSelector((state) => state.orders);
  const isLoading = status === 'loading' || status === 'idle';

  useEffect(() => {
    dispatch(fetchOrderTracking(id));
  }, [dispatch, id]);

  // Poll for updates every 15s while the order is still active — gives a
  // "live tracking" feel without needing websockets for this build phase.
  useEffect(() => {
    if (!tracking || !ACTIVE_STATUSES.includes(tracking.status)) return;
    const interval = setInterval(() => dispatch(fetchOrderTracking(id)), 15000);
    return () => clearInterval(interval);
  }, [dispatch, id, tracking]);

  const isCancelled = tracking?.status === 'cancelled';
  const currentStepIndex = STATUS_STEPS.findIndex((s) => s.key === tracking?.status);

  return (
    <>
      <Helmet>
        <title>Track Order — Food Express</title>
      </Helmet>

      <div className="mx-auto max-w-xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-extrabold text-secondary">Track Order</h1>
          <Link to={ROUTES.ORDER_DETAIL(id)} className="text-sm font-semibold text-primary hover:underline">
            View details
          </Link>
        </div>

        {isLoading && <Skeleton height={320} borderRadius={24} className="mt-6" />}

        {status === 'failed' && (
          <div className="mt-6">
            <ErrorState title="Couldn't load tracking info" message={error} onRetry={() => dispatch(fetchOrderTracking(id))} />
          </div>
        )}

        {tracking && (
          <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-6">
            <p className="text-sm font-semibold text-secondary/50">{tracking.order_number}</p>

            {isCancelled ? (
              <div className="mt-6 flex flex-col items-center gap-3 py-8 text-center">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-danger-light text-danger">
                  <XCircle className="h-7 w-7" />
                </div>
                <h2 className="text-lg font-bold text-secondary">This order was cancelled</h2>
              </div>
            ) : (
              <div className="mt-6 space-y-0">
                {STATUS_STEPS.map((step, index) => {
                  const isDone = index <= currentStepIndex;
                  const isCurrent = index === currentStepIndex;
                  const historyEntry = tracking.status_history.find((h) => h.status === step.key);

                  return (
                    <div key={step.key} className="relative flex gap-4 pb-8 last:pb-0">
                      {index < STATUS_STEPS.length - 1 && (
                        <span
                          className={cn(
                            'absolute left-[19px] top-10 h-full w-0.5',
                            isDone && index < currentStepIndex ? 'bg-primary' : 'bg-slate-100'
                          )}
                        />
                      )}
                      <motion.div
                        animate={isCurrent ? { scale: [1, 1.15, 1] } : {}}
                        transition={{ repeat: isCurrent ? Infinity : 0, duration: 1.6 }}
                        className={cn(
                          'relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full',
                          isDone ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400'
                        )}
                      >
                        <step.icon className="h-4.5 w-4.5" />
                      </motion.div>
                      <div className="pt-1.5">
                        <p className={cn('text-sm font-semibold', isDone ? 'text-secondary' : 'text-secondary/40')}>
                          {step.label}
                        </p>
                        {historyEntry && (
                          <p className="mt-0.5 text-xs text-secondary/40">
                            {new Date(historyEntry.timestamp).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}

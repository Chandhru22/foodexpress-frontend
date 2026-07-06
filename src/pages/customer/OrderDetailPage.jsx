import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { MapPin, CreditCard, Route } from 'lucide-react';
import Skeleton from 'react-loading-skeleton';

import { fetchOrderDetail, cancelOrder } from '@redux/slices/ordersSlice';
import Button from '@components/ui/Button';
import ErrorState from '@components/common/ErrorState';
import { ROUTES } from '@constants/routePaths';
import { cn } from '@utils/cn';

const STATUS_STYLES = {
  pending: 'bg-warning-light text-warning',
  confirmed: 'bg-accent/10 text-accent',
  preparing: 'bg-accent/10 text-accent',
  out_for_delivery: 'bg-primary-light text-primary',
  delivered: 'bg-success-light text-success',
  cancelled: 'bg-danger-light text-danger',
};

const CANCELLABLE_STATUSES = ['pending', 'confirmed', 'preparing'];

export default function OrderDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [isCancelling, setIsCancelling] = useState(false);
  const { current: order, status, error } = useSelector((state) => state.orders);
  const isLoading = status === 'loading' || status === 'idle';

  useEffect(() => {
    dispatch(fetchOrderDetail(id));
  }, [dispatch, id]);

  const handleCancel = async () => {
    setIsCancelling(true);
    const result = await dispatch(cancelOrder(id));
    setIsCancelling(false);
    if (cancelOrder.fulfilled.match(result)) {
      toast.success('Order cancelled');
    } else {
      toast.error(result.payload || 'Could not cancel this order');
    }
  };

  return (
    <>
      <Helmet>
        <title>Order Details — Food Express</title>
      </Helmet>

      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
        {isLoading && <Skeleton height={400} borderRadius={24} />}

        {status === 'failed' && (
          <ErrorState title="Couldn't load this order" message={error} onRetry={() => dispatch(fetchOrderDetail(id))} />
        )}

        {order && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h1 className="text-xl font-extrabold text-secondary">{order.order_number}</h1>
                <p className="mt-1 text-xs text-secondary/50">
                  Placed on {new Date(order.created_at).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                </p>
              </div>
              <span className={cn('rounded-full px-3 py-1 text-xs font-bold', STATUS_STYLES[order.status])}>
                {order.status.replace(/_/g, ' ')}
              </span>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-5">
              <h2 className="text-sm font-bold text-secondary">Items</h2>
              <div className="mt-3 space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    {item.product_image && (
                      <img src={item.product_image} alt={item.product_name} className="h-14 w-14 rounded-lg object-cover" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-secondary">{item.product_name}</p>
                      <p className="text-xs text-secondary/50">Qty {item.quantity} × ₹{item.price}</p>
                    </div>
                    <p className="text-sm font-bold text-secondary">₹{item.subtotal}</p>
                  </div>
                ))}
              </div>

              <div className="my-4 h-px bg-slate-100" />

              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-secondary/60">
                  <span>Subtotal</span><span>₹{order.subtotal}</span>
                </div>
                <div className="flex justify-between text-secondary/60">
                  <span>Delivery fee</span><span>₹{order.delivery_fee}</span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-success">
                    <span>Discount</span><span>-₹{order.discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-secondary">
                  <span>Total</span><span>₹{order.total_amount}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-slate-100 bg-white p-5">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div className="text-sm text-secondary/70">
                  <p className="font-semibold text-secondary">{order.full_name}</p>
                  <p>{order.address_line1}{order.address_line2 && `, ${order.address_line2}`}</p>
                  <p>{order.city}, {order.state} {order.postal_code}</p>
                  <p className="mt-1 text-xs text-secondary/40">{order.phone_number}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2.5 text-sm text-secondary/70">
                <CreditCard className="h-4 w-4 text-primary" />
                <span className="capitalize">{order.payment_method.replace(/_/g, ' ')}</span>
                <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-bold', order.payment_status === 'paid' ? 'bg-success-light text-success' : 'bg-warning-light text-warning')}>
                  {order.payment_status}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link to={ROUTES.ORDER_TRACKING(order.id)}>
                <Button icon={Route}>Track Order</Button>
              </Link>
              {CANCELLABLE_STATUSES.includes(order.status) && (
                <Button variant="outline" onClick={handleCancel} isLoading={isCancelling}>
                  Cancel Order
                </Button>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
}

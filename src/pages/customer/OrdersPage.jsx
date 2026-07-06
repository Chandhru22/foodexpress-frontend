import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Package, ChevronRight } from 'lucide-react';
import Skeleton from 'react-loading-skeleton';

import { fetchOrders } from '@redux/slices/ordersSlice';
import ErrorState from '@components/common/ErrorState';
import Button from '@components/ui/Button';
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

const STATUS_LABELS = {
  pending: 'Pending Payment',
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  out_for_delivery: 'Out for Delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export default function OrdersPage() {
  const dispatch = useDispatch();
  const { list: orders, status, error } = useSelector((state) => state.orders);
  const isLoading = status === 'loading' || status === 'idle';

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  return (
    <>
      <Helmet>
        <title>My Orders — Food Express</title>
      </Helmet>

      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-extrabold text-secondary">My Orders</h1>

        <div className="mt-6 space-y-3">
          {isLoading && Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} height={100} borderRadius={16} />)}

          {status === 'failed' && (
            <ErrorState title="Couldn't load your orders" message={error} onRetry={() => dispatch(fetchOrders())} />
          )}

          {!isLoading && status !== 'failed' && orders.length === 0 && (
            <div className="flex flex-col items-center gap-4 py-16 text-center">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary-light text-primary">
                <Package className="h-7 w-7" />
              </div>
              <h2 className="text-lg font-bold text-secondary">No orders yet</h2>
              <p className="max-w-xs text-sm text-secondary/50">Your order history will show up here once you place one.</p>
              <Link to={ROUTES.PRODUCT_LIST}>
                <Button>Start ordering</Button>
              </Link>
            </div>
          )}

          {!isLoading &&
            orders.map((order) => (
              <Link
                key={order.id}
                to={ROUTES.ORDER_DETAIL(order.id)}
                className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary-light text-primary">
                  <Package className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-secondary">{order.order_number}</p>
                    <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-bold', STATUS_STYLES[order.status])}>
                      {STATUS_LABELS[order.status] || order.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-secondary/50">
                    {order.item_count} item{order.item_count === 1 ? '' : 's'} · {new Date(order.created_at).toLocaleDateString()}
                  </p>
                </div>
                <p className="shrink-0 text-sm font-bold text-secondary">₹{order.total_amount}</p>
                <ChevronRight className="h-4 w-4 shrink-0 text-secondary/30" />
              </Link>
            ))}
        </div>
      </div>
    </>
  );
}

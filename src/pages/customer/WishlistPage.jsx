import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

import { fetchWishlist } from '@redux/slices/wishlistSlice';
import ProductCard from '@components/common/ProductCard';
import ProductCardSkeleton from '@components/common/ProductCardSkeleton';
import ErrorState from '@components/common/ErrorState';
import Button from '@components/ui/Button';
import { ROUTES } from '@constants/routePaths';

export default function WishlistPage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.wishlist);
  const isLoading = status === 'loading' || status === 'idle';
  const isFailed = status === 'failed';

  useEffect(() => {
    dispatch(fetchWishlist());
  }, [dispatch]);

  return (
    <>
      <Helmet>
        <title>Your Wishlist — Food Express</title>
      </Helmet>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-extrabold text-secondary">Your Wishlist</h1>
        <p className="mt-1 text-sm text-secondary/50">
          {isLoading ? 'Loading…' : `${items.length} item${items.length === 1 ? '' : 's'} saved`}
        </p>

        <div className="mt-6">
          {isLoading && <ProductCardSkeleton count={8} />}

          {isFailed && (
            <ErrorState
              title="Couldn't load your wishlist"
              message={error || 'Please check your connection and try again.'}
              onRetry={() => dispatch(fetchWishlist())}
            />
          )}

          {!isLoading && !isFailed && items.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-4 py-16 text-center"
            >
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary-light text-primary">
                <Heart className="h-7 w-7" />
              </div>
              <h2 className="text-lg font-bold text-secondary">Your wishlist is empty</h2>
              <p className="max-w-xs text-sm text-secondary/50">
                Tap the heart icon on any dish to save it here for later.
              </p>
              <Link to={ROUTES.PRODUCT_LIST}>
                <Button>Browse products</Button>
              </Link>
            </motion.div>
          )}

          {!isLoading && !isFailed && items.length > 0 && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence>
                {items.map((entry) => (
                  <motion.div
                    key={entry.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                  >
                    <ProductCard product={entry.product_detail} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

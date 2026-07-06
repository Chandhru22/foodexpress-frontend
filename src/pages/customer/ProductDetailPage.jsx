import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { Star, Minus, Plus, Heart, ChevronRight, Clock } from 'lucide-react';
import Skeleton from 'react-loading-skeleton';

import { fetchProductDetail, clearCurrentProduct } from '@redux/slices/productsSlice';
import { addToCart } from '@redux/slices/cartSlice';
import { addToWishlist, removeFromWishlist } from '@redux/slices/wishlistSlice';
import Button from '@components/ui/Button';
import ErrorState from '@components/common/ErrorState';
import { ROUTES } from '@constants/routePaths';
import { cn } from '@utils/cn';

export default function ProductDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const { current: product, status, error } = useSelector((state) => state.products);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const isLoading = status === 'loading' || status === 'idle';

  const wishlistEntry = wishlistItems.find((w) => (w.product?.id ?? w.product) === product?.id);

  useEffect(() => {
    dispatch(fetchProductDetail(id));
    setQuantity(1);
    return () => dispatch(clearCurrentProduct());
  }, [dispatch, id]);

  const requireAuth = (action) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to continue');
      navigate(ROUTES.LOGIN);
      return;
    }
    action();
  };

  const handleAddToCart = () => {
    requireAuth(async () => {
      setIsAdding(true);
      const result = await dispatch(addToCart({ product: product.id, quantity }));
      setIsAdding(false);
      if (addToCart.fulfilled.match(result)) toast.success(`${product.name} added to cart`);
      else toast.error(result.payload || 'Could not add to cart');
    });
  };

  const handleWishlistToggle = () => {
    requireAuth(() => {
      if (wishlistEntry) {
        dispatch(removeFromWishlist(wishlistEntry.id));
      } else {
        dispatch(addToWishlist(product.id)).then((res) => {
          if (addToWishlist.fulfilled.match(res)) toast.success('Added to wishlist');
        });
      }
    });
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <Skeleton height={400} borderRadius={24} />
          <div className="space-y-3">
            <Skeleton height={32} width="70%" />
            <Skeleton height={20} width="40%" />
            <Skeleton height={80} />
            <Skeleton height={48} width={180} />
          </div>
        </div>
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <ErrorState title="Couldn't load this product" message={error} onRetry={() => dispatch(fetchProductDetail(id))} />
      </div>
    );
  }

  if (!product) return null;

  return (
    <>
      <Helmet>
        <title>{product.name} — Food Express</title>
      </Helmet>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-1.5 text-xs text-secondary/50">
          <Link to={ROUTES.HOME} className="hover:text-primary">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to={ROUTES.PRODUCT_LIST} className="hover:text-primary">Products</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-secondary">{product.name}</span>
        </nav>

        <div className="grid gap-10 md:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-slate-100">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
            {product.discount_percent > 0 && (
              <span className="absolute left-4 top-4 rounded-full bg-danger px-3 py-1 text-xs font-bold text-white">
                {product.discount_percent}% OFF
              </span>
            )}
            {!product.in_stock && (
              <div className="absolute inset-0 grid place-items-center bg-white/70 backdrop-blur-sm">
                <span className="rounded-full bg-secondary px-4 py-1.5 text-sm font-bold text-white">Out of Stock</span>
              </div>
            )}
          </div>

          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">{product.category_name}</p>
                <h1 className="mt-1 text-2xl font-extrabold text-secondary">{product.name}</h1>
              </div>
              <button
                onClick={handleWishlistToggle}
                aria-label="Toggle wishlist"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-slate-200 transition hover:scale-105"
              >
                <Heart className={cn('h-5 w-5', wishlistEntry ? 'fill-primary text-primary' : 'text-secondary/40')} />
              </button>
            </div>

            <div className="mt-3 flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1 font-semibold text-secondary">
                <Star className="h-4 w-4 fill-warning text-warning" /> {product.rating} ({product.rating_count} ratings)
              </span>
              <span className="flex items-center gap-1 text-secondary/50">
                <Clock className="h-4 w-4" /> {product.preparation_time_minutes} min
              </span>
              <span
                className={cn('inline-block h-3 w-3 rounded-sm border', product.is_vegetarian ? 'border-success' : 'border-danger')}
                title={product.is_vegetarian ? 'Vegetarian' : 'Non-vegetarian'}
              >
                <span className={cn('block h-full w-full scale-50 rounded-full', product.is_vegetarian ? 'bg-success' : 'bg-danger')} />
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-secondary">₹{product.price}</span>
              {product.original_price && (
                <span className="text-lg text-secondary/40 line-through">₹{product.original_price}</span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-secondary/60">{product.description}</p>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-center gap-3 rounded-full border border-slate-200 px-2 py-1.5">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="grid h-8 w-8 place-items-center rounded-full text-secondary/60 hover:bg-secondary/5"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-6 text-center text-sm font-bold text-secondary">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="grid h-8 w-8 place-items-center rounded-full text-secondary/60 hover:bg-secondary/5"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button onClick={handleAddToCart} isLoading={isAdding} disabled={!product.in_stock} className="flex-1">
                {product.in_stock ? 'Add to Cart' : 'Out of Stock'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

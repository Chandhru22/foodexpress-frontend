import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Star, Plus } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { ROUTES } from '@constants/routePaths';
import { addToWishlist, removeFromWishlist } from '@redux/slices/wishlistSlice';
import { addToCart } from '@redux/slices/cartSlice';
import { cn } from '@utils/cn';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const isWishlisted = wishlistItems.some((w) => (w.product?.id ?? w.product) === product.id);

  const requireAuth = (action) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to continue');
      navigate(ROUTES.LOGIN);
      return;
    }
    action();
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    requireAuth(() => {
      if (isWishlisted) {
        const entry = wishlistItems.find((w) => (w.product?.id ?? w.product) === product.id);
        dispatch(removeFromWishlist(entry.id));
      } else {
        dispatch(addToWishlist(product.id)).then((res) => {
          if (addToWishlist.fulfilled.match(res)) toast.success('Added to wishlist');
        });
      }
    });
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    requireAuth(() => {
      dispatch(addToCart({ product: product.id, quantity: 1 })).then((res) => {
        if (addToCart.fulfilled.match(res)) toast.success(`${product.name} added to cart`);
        else toast.error(res.payload || 'Could not add to cart');
      });
    });
  };

  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}>
      <Link to={ROUTES.PRODUCT_DETAIL(product.id)} className="group block card-premium overflow-hidden">
        <div className="relative aspect-square overflow-hidden bg-slate-100">
          <img
            src={product.image || product.thumbnail}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <button
            onClick={handleWishlistToggle}
            aria-label="Toggle wishlist"
            className="absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:scale-110"
          >
            <Heart className={cn('h-4 w-4', isWishlisted ? 'fill-primary text-primary' : 'text-secondary/50')} />
          </button>
          {product.discount_percent > 0 && (
            <span className="absolute left-2.5 top-2.5 rounded-full bg-danger px-2 py-0.5 text-[10px] font-bold text-white">
              {product.discount_percent}% OFF
            </span>
          )}
          {!product.is_available && (
            <div className="absolute inset-0 grid place-items-center bg-white/70 backdrop-blur-[1px]">
              <span className="rounded-full bg-secondary px-3 py-1 text-[11px] font-bold text-white">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        <div className="p-3">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate text-sm font-semibold text-secondary">{product.name}</h3>
            <span
              className={cn(
                'inline-block h-3 w-3 shrink-0 rounded-sm border',
                product.is_vegetarian ? 'border-success' : 'border-danger'
              )}
              title={product.is_vegetarian ? 'Vegetarian' : 'Non-vegetarian'}
            >
              <span className={cn('block h-full w-full scale-50 rounded-full', product.is_vegetarian ? 'bg-success' : 'bg-danger')} />
            </span>
          </div>
          <p className="mt-0.5 truncate text-xs text-secondary/50">{product.category_name || product.description}</p>

          <div className="mt-1.5 flex items-center gap-1 text-xs">
            <Star className="h-3.5 w-3.5 fill-warning text-warning" />
            <span className="font-medium text-secondary/70">{product.rating ?? '4.5'}</span>
          </div>

          <div className="mt-2 flex items-center justify-between">
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm font-bold text-secondary">₹{product.price}</span>
              {product.original_price && (
                <span className="text-xs text-secondary/40 line-through">₹{product.original_price}</span>
              )}
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!product.is_available}
              aria-label="Add to cart"
              className="grid h-8 w-8 place-items-center rounded-full bg-primary-light text-primary transition hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-primary-light disabled:hover:text-primary"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

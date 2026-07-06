import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Truck, ShieldCheck, Clock } from 'lucide-react';
import { ROUTES } from '@constants/routePaths';
import { fetchCategories } from '@redux/slices/categoriesSlice';
import { fetchFeaturedProducts, fetchTrendingProducts } from '@redux/slices/productsSlice';
import ProductCard from '@components/common/ProductCard';
import ProductCardSkeleton from '@components/common/ProductCardSkeleton';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export default function HomePage() {
  const dispatch = useDispatch();
  const { list: categories } = useSelector((state) => state.categories);
  const { featured, trending, status } = useSelector((state) => state.products);
  const isLoading = status === 'loading' || status === 'idle';

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchFeaturedProducts());
    dispatch(fetchTrendingProducts());
  }, [dispatch]);

  return (
    <>
      <Helmet>
        <title>Food Express — Great food, delivered fast</title>
      </Helmet>

      {/* Hero */}
      <section className="relative overflow-hidden gradient-dark">
        <div className="pointer-events-none absolute -right-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-primary/25 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24 lg:px-8">
          <motion.div initial="hidden" animate="show" variants={fadeUp} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-primary">
              Delivering to 40+ cities
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              Your favorite food,<br />delivered <span className="text-primary">in minutes</span>.
            </h1>
            <p className="mt-4 max-w-md text-white/60">
              Order from thousands of restaurants near you — fresh, fast, and tracked live from kitchen to doorstep.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={ROUTES.PRODUCT_LIST}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-primary-hover hover:shadow-premium"
              >
                Order now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={ROUTES.ABOUT}
                className="inline-flex items-center rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                How it works
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="relative hidden lg:block"
          >
            <div className="glass-dark absolute -left-4 top-6 z-10 flex items-center gap-3 rounded-2xl p-4">
              <Clock className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm font-bold text-white">25 min</p>
                <p className="text-xs text-white/50">avg. delivery</p>
              </div>
            </div>
            <div className="aspect-square rounded-[2rem] gradient-brand shadow-premium" />
          </motion.div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            { icon: Truck, title: 'Fast delivery', desc: 'Average 25-minute delivery window' },
            { icon: ShieldCheck, title: 'Secure payments', desc: 'Every transaction encrypted end-to-end' },
            { icon: Clock, title: 'Live tracking', desc: 'Watch your order from kitchen to door' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-light text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-secondary">{title}</p>
                <p className="text-xs text-secondary/50">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-xl font-extrabold text-secondary">Browse by category</h2>
          <div className="mt-5 flex gap-4 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={ROUTES.CATEGORY(cat.slug || cat.id)}
                className="flex shrink-0 flex-col items-center gap-2 rounded-2xl border border-slate-100 bg-white px-5 py-4 transition hover:-translate-y-1 hover:shadow-card-hover"
              >
                <img src={cat.image} alt={cat.name} className="h-12 w-12 rounded-full object-cover" />
                <span className="text-xs font-semibold text-secondary">{cat.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-secondary">Featured for you</h2>
          <Link to={ROUTES.PRODUCT_LIST} className="text-sm font-semibold text-primary hover:underline">
            View all
          </Link>
        </div>
        <div className="mt-5">
          {isLoading ? (
            <ProductCardSkeleton />
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Trending */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-secondary">Trending now</h2>
          <Link to={ROUTES.PRODUCT_LIST} className="text-sm font-semibold text-primary hover:underline">
            View all
          </Link>
        </div>
        <div className="mt-5">
          {isLoading ? (
            <ProductCardSkeleton />
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {trending.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

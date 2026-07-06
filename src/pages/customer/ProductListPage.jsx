import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { SlidersHorizontal, X } from 'lucide-react';

import { fetchProducts } from '@redux/slices/productsSlice';
import { fetchCategories } from '@redux/slices/categoriesSlice';
import ProductCard from '@components/common/ProductCard';
import ProductCardSkeleton from '@components/common/ProductCardSkeleton';
import ErrorState from '@components/common/ErrorState';
import Pagination from '@components/common/Pagination';
import { cn } from '@utils/cn';

const PAGE_SIZE = 12; // must match DRF's REST_FRAMEWORK.PAGE_SIZE in settings.py

const SORT_OPTIONS = [
  { value: '', label: 'Most relevant' },
  { value: '-created_at', label: 'Newest first' },
  { value: 'price', label: 'Price: Low to High' },
  { value: '-price', label: 'Price: High to Low' },
  { value: '-rating', label: 'Highest rated' },
];

export default function ProductListPage() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const { list: products, count, status, error } = useSelector((state) => state.products);
  const { list: categories } = useSelector((state) => state.categories);

  // Filters live in the URL so they survive refresh/back-button and are shareable.
  const page = Number(searchParams.get('page')) || 1;
  const categoryId = searchParams.get('category') || '';
  const vegOnly = searchParams.get('veg') === '1';
  const ordering = searchParams.get('ordering') || '';

  const totalPages = Math.max(1, Math.ceil(count / PAGE_SIZE));
  const isLoading = status === 'loading';
  const isFailed = status === 'failed';

  const requestParams = useMemo(() => {
    const params = { page };
    if (categoryId) params.category = categoryId;
    if (vegOnly) params.is_vegetarian = true;
    if (ordering) params.ordering = ordering;
    return params;
  }, [page, categoryId, vegOnly, ordering]);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchProducts(requestParams));
  }, [dispatch, requestParams]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete('page'); // any filter change resets pagination back to page 1
    setSearchParams(next);
  };

  const handlePageChange = (nextPage) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(nextPage));
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearFilters = () => setSearchParams({});
  const hasActiveFilters = Boolean(categoryId || vegOnly || ordering);

  const handleRetry = () => dispatch(fetchProducts(requestParams));

  return (
    <>
      <Helmet>
        <title>All Products — Food Express</title>
      </Helmet>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-secondary">All Products</h1>
            <p className="mt-1 text-sm text-secondary/50">
              {isLoading ? 'Loading…' : `${count} item${count === 1 ? '' : 's'} available`}
            </p>
          </div>

          <button
            onClick={() => setIsFilterOpen((o) => !o)}
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-secondary lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </button>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[240px_1fr]">
          {/* Filters sidebar */}
          <aside className={cn('lg:block', isFilterOpen ? 'block' : 'hidden')}>
            <div className="sticky top-20 space-y-6 rounded-2xl border border-slate-100 bg-white p-5">
              <div className="flex items-center justify-between lg:hidden">
                <h2 className="text-sm font-bold text-secondary">Filters</h2>
                <button onClick={() => setIsFilterOpen(false)} aria-label="Close filters">
                  <X className="h-4 w-4 text-secondary/50" />
                </button>
              </div>

              <div>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-secondary/40">Category</h3>
                <div className="flex flex-col gap-1.5">
                  <button
                    onClick={() => updateParam('category', '')}
                    className={cn(
                      'rounded-lg px-3 py-2 text-left text-sm font-medium transition',
                      !categoryId ? 'bg-primary-light text-primary' : 'text-secondary/70 hover:bg-secondary/5'
                    )}
                  >
                    All categories
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => updateParam('category', String(cat.id))}
                      className={cn(
                        'rounded-lg px-3 py-2 text-left text-sm font-medium transition',
                        categoryId === String(cat.id) ? 'bg-primary-light text-primary' : 'text-secondary/70 hover:bg-secondary/5'
                      )}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-secondary/40">Diet</h3>
                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-secondary/70">
                  <input
                    type="checkbox"
                    checked={vegOnly}
                    onChange={(e) => updateParam('veg', e.target.checked ? '1' : '')}
                    className="h-4 w-4 rounded border-slate-300 text-success focus:ring-success/30"
                  />
                  Vegetarian only
                </label>
              </div>

              <div>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-secondary/40">Sort by</h3>
                <select
                  value={ordering}
                  onChange={(e) => updateParam('ordering', e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-secondary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {hasActiveFilters && (
                <button onClick={clearFilters} className="text-sm font-semibold text-primary hover:underline">
                  Clear all filters
                </button>
              )}
            </div>
          </aside>

          {/* Product grid */}
          <div>
            {isLoading && <ProductCardSkeleton count={PAGE_SIZE} />}

            {isFailed && (
              <ErrorState
                title="Couldn't load products"
                message={error || 'We had trouble reaching the server. Please check your connection and try again.'}
                onRetry={handleRetry}
              />
            )}

            {!isLoading && !isFailed && products.length === 0 && (
              <div className="rounded-2xl border border-slate-100 bg-white px-6 py-20 text-center">
                <p className="text-sm font-medium text-secondary/60">
                  No products match these filters.
                </p>
                {hasActiveFilters && (
                  <button onClick={clearFilters} className="mt-3 text-sm font-semibold text-primary hover:underline">
                    Clear filters
                  </button>
                )}
              </div>
            )}

            {!isLoading && !isFailed && products.length > 0 && (
              <>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                <Pagination currentPage={page} totalPages={totalPages} onPageChange={handlePageChange} />
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

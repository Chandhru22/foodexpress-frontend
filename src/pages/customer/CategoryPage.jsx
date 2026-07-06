import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

import { fetchCategories } from '@redux/slices/categoriesSlice';
import { fetchProducts } from '@redux/slices/productsSlice';
import ProductCard from '@components/common/ProductCard';
import ProductCardSkeleton from '@components/common/ProductCardSkeleton';
import ErrorState from '@components/common/ErrorState';
import Pagination from '@components/common/Pagination';
import { ROUTES } from '@constants/routePaths';

const PAGE_SIZE = 12;

export default function CategoryPage() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;

  const { list: categories, status: categoriesStatus } = useSelector((state) => state.categories);
  const { list: products, count, status: productsStatus, error } = useSelector((state) => state.products);

  const category = useMemo(
    () => categories.find((c) => c.slug === slug || String(c.id) === slug),
    [categories, slug]
  );

  const totalPages = Math.max(1, Math.ceil(count / PAGE_SIZE));
  const isLoadingCategories = categoriesStatus === 'idle' || categoriesStatus === 'loading';
  const isLoadingProducts = productsStatus === 'loading';
  const isFailed = productsStatus === 'failed';

  useEffect(() => {
    if (categories.length === 0) dispatch(fetchCategories());
  }, [dispatch, categories.length]);

  useEffect(() => {
    if (category) {
      dispatch(fetchProducts({ category: category.id, page }));
    }
  }, [dispatch, category, page]);

  const handlePageChange = (nextPage) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(nextPage));
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isLoadingCategories && !category) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-xl font-bold text-secondary">Category not found</h1>
        <p className="mt-2 text-sm text-secondary/50">This category may have been removed or renamed.</p>
        <Link to={ROUTES.PRODUCT_LIST} className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
          Browse all products
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{category ? `${category.name} — Food Express` : 'Category — Food Express'}</title>
      </Helmet>

      {category && (
        <div className="gradient-dark">
          <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-10 sm:px-6 lg:px-8">
            {category.image && (
              <img src={category.image} alt={category.name} className="h-16 w-16 rounded-2xl object-cover" />
            )}
            <div>
              <h1 className="text-2xl font-extrabold text-white">{category.name}</h1>
              {category.description && <p className="mt-1 text-sm text-white/60">{category.description}</p>}
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {(isLoadingCategories || isLoadingProducts) && <ProductCardSkeleton count={PAGE_SIZE} />}

        {isFailed && (
          <ErrorState
            title="Couldn't load products"
            message={error || 'Please check your connection and try again.'}
            onRetry={() => category && dispatch(fetchProducts({ category: category.id, page }))}
          />
        )}

        {!isLoadingProducts && !isFailed && products.length === 0 && (
          <div className="rounded-2xl border border-slate-100 bg-white px-6 py-20 text-center">
            <p className="text-sm font-medium text-secondary/60">No products found in this category yet.</p>
          </div>
        )}

        {!isLoadingProducts && !isFailed && products.length > 0 && (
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
    </>
  );
}

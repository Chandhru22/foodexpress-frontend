import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { SearchX } from 'lucide-react';

import { searchProducts } from '@redux/slices/productsSlice';
import ProductCard from '@components/common/ProductCard';
import ProductCardSkeleton from '@components/common/ProductCardSkeleton';
import ErrorState from '@components/common/ErrorState';

export default function SearchPage() {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const { searchResults, status, error } = useSelector((state) => state.products);
  const isLoading = status === 'loading';
  const isFailed = status === 'failed';

  useEffect(() => {
    if (query.trim()) dispatch(searchProducts(query.trim()));
  }, [dispatch, query]);

  return (
    <>
      <Helmet>
        <title>{query ? `"${query}" — Search Results` : 'Search'} — Food Express</title>
      </Helmet>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-extrabold text-secondary">
          {query ? (
            <>Results for <span className="text-primary">&ldquo;{query}&rdquo;</span></>
          ) : (
            'Search'
          )}
        </h1>
        {!isLoading && query && (
          <p className="mt-1 text-sm text-secondary/50">
            {searchResults.length} result{searchResults.length === 1 ? '' : 's'} found
          </p>
        )}

        <div className="mt-6">
          {!query.trim() && (
            <div className="rounded-2xl border border-slate-100 bg-white px-6 py-20 text-center">
              <p className="text-sm font-medium text-secondary/60">Use the search bar above to find dishes.</p>
            </div>
          )}

          {query.trim() && isLoading && <ProductCardSkeleton count={8} />}

          {query.trim() && isFailed && (
            <ErrorState
              title="Search failed"
              message={error || 'Please check your connection and try again.'}
              onRetry={() => dispatch(searchProducts(query.trim()))}
            />
          )}

          {query.trim() && !isLoading && !isFailed && searchResults.length === 0 && (
            <div className="flex flex-col items-center gap-4 py-16 text-center">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary-light text-primary">
                <SearchX className="h-7 w-7" />
              </div>
              <h2 className="text-lg font-bold text-secondary">No matches found</h2>
              <p className="max-w-xs text-sm text-secondary/50">
                Try a different keyword or check the spelling.
              </p>
            </div>
          )}

          {query.trim() && !isLoading && !isFailed && searchResults.length > 0 && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {searchResults.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

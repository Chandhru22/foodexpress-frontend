import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

/** Grid of skeleton cards shown while product data is loading — never a blank page. */
export default function ProductCardSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-2xl border border-slate-100 bg-white p-3">
          <Skeleton height={140} borderRadius={12} />
          <Skeleton height={16} width="80%" className="mt-3" />
          <Skeleton height={14} width="50%" className="mt-2" />
          <Skeleton height={32} className="mt-3" borderRadius={8} />
        </div>
      ))}
    </div>
  );
}

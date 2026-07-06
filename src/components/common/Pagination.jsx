import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@utils/cn';

/**
 * Renders numbered page controls for DRF's PageNumberPagination
 * ({ count, next, previous, results }). Keeps a max of 5 visible page
 * numbers with ellipses so it doesn't overflow on large catalogs.
 */
export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = getVisiblePages(currentPage, totalPages);

  return (
    <nav className="mt-8 flex items-center justify-center gap-1.5" aria-label="Product pages">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className="grid h-9 w-9 place-items-center rounded-full text-secondary/60 transition hover:bg-secondary/5 disabled:opacity-30 disabled:hover:bg-transparent"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {pages.map((page, idx) =>
        page === '...' ? (
          <span key={`ellipsis-${idx}`} className="grid h-9 w-9 place-items-center text-sm text-secondary/40">
            …
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            aria-current={page === currentPage ? 'page' : undefined}
            className={cn(
              'grid h-9 w-9 place-items-center rounded-full text-sm font-semibold transition',
              page === currentPage ? 'bg-primary text-white' : 'text-secondary/70 hover:bg-secondary/5'
            )}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className="grid h-9 w-9 place-items-center rounded-full text-secondary/60 transition hover:bg-secondary/5 disabled:opacity-30 disabled:hover:bg-transparent"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}

function getVisiblePages(current, total) {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);

  if (current <= 3) return [1, 2, 3, 4, '...', total];
  if (current >= total - 2) return [1, '...', total - 3, total - 2, total - 1, total];
  return [1, '...', current - 1, current, current + 1, '...', total];
}

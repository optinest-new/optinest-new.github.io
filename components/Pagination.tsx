import Link from 'next/link';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

function pageHref(page: number): string {
  if (page <= 1) {
    return '/blog';
  }

  return `/blog/page/${page}`;
}

export function Pagination({ currentPage, totalPages }: PaginationProps) {
  return (
    <nav className="mt-12 grid gap-4 sm:grid-cols-3" aria-label="Pagination">
      {currentPage > 1 ? (
        <Link
          href={pageHref(currentPage - 1)}
          rel="prev"
          className="rounded-[10px] border border-line bg-soft px-6 py-4 text-center text-sm font-semibold text-ink hover:bg-line"
        >
          Prev
        </Link>
      ) : (
        <div className="rounded-[10px] border border-line bg-soft px-6 py-4 text-center text-sm font-semibold text-body">Prev</div>
      )}

      <div className="rounded-[10px] border border-line bg-white px-6 py-4 text-center text-sm font-semibold text-ink">
        Page {currentPage} of {totalPages}
      </div>

      {currentPage < totalPages ? (
        <Link
          href={pageHref(currentPage + 1)}
          rel="next"
          className="rounded-[10px] border border-line bg-soft px-6 py-4 text-center text-sm font-semibold text-ink hover:bg-line"
        >
          Next
        </Link>
      ) : (
        <div className="rounded-[10px] border border-line bg-soft px-6 py-4 text-center text-sm font-semibold text-body">Next</div>
      )}
    </nav>
  );
}

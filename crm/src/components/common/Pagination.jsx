import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

/** Always returns at most 7 slots so the control never jumps around. */
const getPageItems = (current, total) => {
  if (total <= 7) return range(1, total).map((page) => ({ type: "page", page }));
  let pages;
  if (current <= 4) pages = [...range(1, 5), "end-ellipsis", total];
  else if (current >= total - 3) pages = [1, "start-ellipsis", ...range(total - 4, total)];
  else pages = [1, "start-ellipsis", current - 1, current, current + 1, "end-ellipsis", total];

  return pages.map((p) => (typeof p === "number" ? { type: "page", page: p } : { type: "ellipsis", key: p }));
};

// 40px tap target on phones, 32px from sm up
const buttonBase =
  "inline-flex h-10 min-w-10 cursor-pointer items-center justify-center rounded-md border px-2 text-[13px] font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 sm:h-8 sm:min-w-8";

const arrowStyle =
  "border-line bg-card text-content-secondary hover:border-line-strong hover:text-content disabled:cursor-not-allowed disabled:bg-hover disabled:text-content-disabled disabled:hover:border-line";

/**
 * Presentational pagination. The parent owns the page state.
 *
 * Props:
 *  currentPage, totalPages, totalItems, itemsPerPage, onPageChange(page)
 *  itemLabel   optional noun, e.g. "tokens"  ->  "Showing 1–8 of 48 tokens"
 *  suffix      optional text/node appended to the summary
 */
export const Pagination = ({
  currentPage = 1,
  totalPages,
  totalItems = 0,
  itemsPerPage = 5,
  onPageChange,
  itemLabel,
  suffix,
  className,
}) => {
  if (!totalItems) return null;

  const pages = Math.max(1, totalPages ?? Math.ceil(totalItems / itemsPerPage));
  if (pages <= 1) return null;
  const page = Math.min(Math.max(1, currentPage), pages);
  const start = (page - 1) * itemsPerPage + 1;
  const end = Math.min(page * itemsPerPage, totalItems);

  const goTo = (target) => {
    if (target < 1 || target > pages || target === page) return;
    onPageChange?.(target);
  };

  return (
    <div className={cn("flex flex-col items-center gap-3 px-4 py-3 sm:flex-row sm:justify-between sm:px-5", className)}>
      <p className="text-[13px] tabular-nums text-content-muted" aria-live="polite">
        Showing <span className="font-medium text-content">{start}–{end}</span> of{" "}
        <span className="font-medium text-content">{totalItems}</span>
        {itemLabel ? ` ${itemLabel}` : ""}
        {suffix ? <> {suffix}</> : null}
      </p>

      {pages > 1 && (
        <nav aria-label="Pagination">
          <ul className="flex items-center gap-1">
            <li>
              <button
                type="button"
                aria-label="Previous page"
                disabled={page === 1}
                onClick={() => goTo(page - 1)}
                className={cn(buttonBase, arrowStyle)}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>

            {/* Phones show a compact counter instead of page numbers */}
            <li className="px-3 text-[13px] tabular-nums text-content-secondary sm:hidden">
              Page {page} of {pages}
            </li>

            {getPageItems(page, pages).map((item) =>
              item.type === "ellipsis" ? (
                <li key={item.key} aria-hidden="true" className="hidden w-8 text-center text-content-muted sm:block">
                  …
                </li>
              ) : (
                <li key={item.page} className="hidden sm:block">
                  <button
                    type="button"
                    aria-label={`Go to page ${item.page}`}
                    aria-current={item.page === page ? "page" : undefined}
                    onClick={() => goTo(item.page)}
                    className={cn(
                      buttonBase,
                      item.page === page
                        ? "border-primary bg-primary text-content-inverse"
                        : "border-transparent text-content-secondary hover:bg-hover hover:text-content"
                    )}
                  >
                    {item.page}
                  </button>
                </li>
              )
            )}

            <li>
              <button
                type="button"
                aria-label="Next page"
                disabled={page === pages}
                onClick={() => goTo(page + 1)}
                className={cn(buttonBase, arrowStyle)}
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
};
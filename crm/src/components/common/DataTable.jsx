import React from 'react';
import { cn } from '@/lib/cn';

// Responsive column visibility
const HIDE_BELOW = {
  sm: 'hidden sm:table-cell',
  md: 'hidden md:table-cell',
  lg: 'hidden lg:table-cell',
  xl: 'hidden xl:table-cell',
};

// Skeleton loader
const SkeletonBar = ({ className }) => (
  <div
    aria-hidden="true"
    className={cn(
      'h-3.5 rounded-sm bg-hover motion-safe:animate-pulse motion-reduce:animate-none',
      className
    )}
  />
);

// Loading table rows
const TableSkeleton = ({ columns, rows = 5 }) => (
  <>
    {Array.from({ length: rows }, (_, rowIndex) => (
      <tr
        key={rowIndex}
        className="border-b border-line-subtle last:border-0"
      >
        {columns.map((column, columnIndex) => (
          <td
            key={column.key}
            className={cn(
              'h-12 px-3 sm:px-5',
              HIDE_BELOW[column.hideBelow],
              column.cellClassName
            )}
          >
            {column.skeleton ?? (
              <SkeletonBar
                className={
                  ['w-24', 'w-36', 'w-20', 'w-28'][columnIndex % 4]
                }
              />
            )}
          </td>
        ))}
      </tr>
    ))}
  </>
);

// Empty state
const TableEmptyState = ({
  icon: Icon,
  title,
  description,
  action,
}) => (
  <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
    {Icon && (
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-line-subtle bg-canvas text-content-muted">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
    )}

    <h3 className="text-base font-semibold text-content">
      {title}
    </h3>

    {description && (
      <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-content-secondary">
        {description}
      </p>
    )}

    {action && <div className="mt-5">{action}</div>}
  </div>
);

// Table tabs
const TableTabs = ({ tabs, activeTab, onTabChange }) => {
  // Left/Right arrows, Home and End move between tabs
  const handleKeyDown = (event) => {
    const buttons = [...event.currentTarget.querySelectorAll('[role="tab"]')];
    const index = buttons.indexOf(event.target);
    const target = {
      ArrowRight: (index + 1) % buttons.length,
      ArrowLeft: (index - 1 + buttons.length) % buttons.length,
      Home: 0,
      End: buttons.length - 1,
    }[event.key];

    if (index < 0 || target === undefined) return;
    event.preventDefault();
    buttons[target].focus();
    buttons[target].click();
  };

  return (
    <div
      role="tablist"
      onKeyDown={handleKeyDown}
      className="flex gap-6 overflow-x-auto px-4 [scrollbar-width:none] sm:px-5 [&::-webkit-scrollbar]:hidden"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.value;
        const TabIcon = tab.icon;

        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onTabChange?.(tab.value)}
            className={cn(
              'relative inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium transition-colors',
              'after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
              isActive
                ? 'text-content after:bg-primary'
                : 'text-content-muted after:bg-transparent hover:text-content hover:after:bg-line'
            )}
          >
            {TabIcon && <TabIcon className="h-4 w-4" aria-hidden="true" />}

            {tab.label}

            {tab.count !== undefined && (
              <span
                className={cn(
                  'min-w-5 rounded-sm px-1.5 text-center text-xs leading-5 tabular-nums transition-colors',
                  isActive ? 'bg-primary text-content-inverse' : 'bg-hover text-content-secondary'
                )}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

const DataTable = ({
  // Data
  columns = [],
  rows = [],
  getRowKey = (row) => row.id ?? row._id,

  // Loading
  isLoading = false,
  skeletonRows = 5,

  // Mobile
  renderMobileRow,

  // Header
  toolbar,
  tabs = [],
  activeTab,
  onTabChange,

  // Footer
  footer,

  // Empty state
  emptyIcon,
  emptyTitle = 'No data found',
  emptyDescription,
  emptyAction,

  // Accessibility
  caption,

  // Styling
  className,
  tableClassName,
  getRowClassName,
}) => {
  const isEmpty = !isLoading && rows.length === 0;
  const hasMobileView = typeof renderMobileRow === 'function';

  return (
    <section
      className={cn(
        'overflow-hidden rounded-lg border border-line bg-surface',
        className
      )}
    >
      {/* Toolbar */}
      {toolbar && (
        <div className="border-b border-line-subtle">
          {toolbar}
        </div>
      )}

      {/* Tabs */}
      {tabs.length > 0 && (
        <div className="border-b border-line-subtle">
          <TableTabs
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={onTabChange}
          />
        </div>
      )}

      {/* Empty State */}
      {isEmpty ? (
        <TableEmptyState
          icon={emptyIcon}
          title={emptyTitle}
          description={emptyDescription}
          action={emptyAction}
        />
      ) : (
        <>
          {/* Desktop Table */}
          <div
            className={cn(
              'overflow-x-auto',
              hasMobileView && 'hidden md:block'
            )}
          >
            <table
              className={cn('w-full text-left text-sm', tableClassName)}
              aria-busy={isLoading || undefined}
            >
              {caption && (
                <caption className="sr-only">
                  {caption}
                </caption>
              )}

              <thead>
                <tr className="border-b border-line-subtle bg-canvas/70">
                  {columns.map((column) => (
                    <th
                      key={column.key}
                      scope="col"
                      className={cn(
                        'h-10 px-3 text-xs font-medium text-content-secondary sm:px-5',
                        HIDE_BELOW[column.hideBelow],
                        column.align === 'right' && 'text-right',
                        column.align === 'center' && 'text-center',
                        column.headerClassName
                      )}
                    >
                      {column.header}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-line-subtle">
                {isLoading ? (
                  <TableSkeleton
                    columns={columns}
                    rows={skeletonRows}
                  />
                ) : (
                  rows.map((row, rowIndex) => (
                    <tr
                      key={getRowKey(row, rowIndex)}
                      className={cn(
                        'transition-colors hover:bg-canvas',
                        getRowClassName?.(row)
                      )}
                    >
                      {columns.map((column) => (
                        <td
                          key={column.key}
                          className={cn(
                            'h-12 px-3 text-sm text-content sm:px-5',
                            HIDE_BELOW[column.hideBelow],
                            column.align === 'right' && 'text-right',
                            column.align === 'center' && 'text-center',
                            column.cellClassName
                          )}
                        >
                          {column.render
                            ? column.render(row)
                            : row[column.key] ?? '—'}
                        </td>
                      ))}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile List */}
          {hasMobileView && (
            <ul
              className="divide-y divide-line-subtle md:hidden"
              aria-busy={isLoading || undefined}
            >
              {isLoading
                ? Array.from(
                    { length: Math.min(skeletonRows, 4) },
                    (_, index) => (
                      <li key={index} className="flex gap-3 p-4">
                        <div className="h-10 w-10 shrink-0 animate-pulse rounded-full bg-hover" />

                        <div className="flex-1 space-y-3">
                          <SkeletonBar className="w-32" />
                          <SkeletonBar className="w-44" />
                          <SkeletonBar className="w-24" />
                        </div>
                      </li>
                    )
                  )
                : rows.map((row, index) => (
                    <li key={getRowKey(row, index)}>
                      {renderMobileRow(row)}
                    </li>
                  ))}
            </ul>
          )}
        </>
      )}

      {/* Footer */}
      {footer && (
        <div className="border-t border-line-subtle">
          {footer}
        </div>
      )}
    </section>
  );
};

export default DataTable;
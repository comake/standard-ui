import React from 'react';
import { twMerge } from 'tailwind-merge';
import { KanbanDraggableCard } from './KanbanDraggableCard';
import { KanbanDroppableColumnBody } from './KanbanDroppableColumnBody';
import { KanbanColumnDef } from './types';

export interface KanbanColumnProps<TItem> {
  column: KanbanColumnDef;
  swimlaneKey?: string;
  swimlaneLabel?: string;
  items: TItem[];
  getItemId: (item: TItem) => string;
  renderCard: (item: TItem) => React.ReactNode;
  isDragEnabled: boolean;
  onCreateInColumn?: (target: { columnKey: string; swimlaneKey?: string }) => void;
  gapClassName: string;
  usingSwimlanes: boolean;
  className?: string;
  headerClassName?: string;
}

function KanbanColumn<TItem>(props: KanbanColumnProps<TItem>) {
  const {
    column,
    swimlaneKey,
    swimlaneLabel,
    items,
    getItemId,
    renderCard,
    isDragEnabled,
    onCreateInColumn,
    gapClassName,
    usingSwimlanes,
    className,
    headerClassName,
  } = props;

  const count = column.count ?? items.length;
  const title = column.label;
  const laneForA11y = swimlaneLabel ? `${swimlaneLabel}, ` : '';

  return (
    <section
      className={twMerge(
        'flex min-h-[200px] w-72 min-w-[17rem] shrink-0 flex-col overflow-hidden rounded-lg',
        'bg-background-base-base-200 pb-4 ring-1 ring-inset ring-border-base-base-300',
        usingSwimlanes ? 'max-h-[min(70dvh,48rem)]' : 'max-h-[min(85dvh,56rem)]',
        className
      )}
      aria-label={`${laneForA11y}${title} column`}
    >
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden">
        <header
          className={twMerge(
            'sticky top-0 z-10 isolate shrink-0 bg-background-base-base-200 px-3 pb-2 pt-3',
            'border-b border-border-base-base-300',
            headerClassName
          )}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold leading-tight text-contrast-base-base-300">
                {title}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-contrast-base-base-200">
                {count === 1 ? '1 item' : `${count} items`}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              {onCreateInColumn ? (
                <button
                  type="button"
                  onClick={() =>
                    onCreateInColumn({
                      columnKey: column.key,
                      ...(swimlaneKey !== undefined ? { swimlaneKey } : {}),
                    })
                  }
                  className="rounded-md border border-border-base-base-400 bg-background-base-base-300 px-2 py-1 text-xs font-semibold text-contrast-base-base-300 transition-colors hover:bg-background-base-base-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-primary-500"
                  aria-label={`Create new item in ${laneForA11y}${title}`}
                >
                  Create
                </button>
              ) : null}
              {column.headerAction ?? (
                <span
                  className="shrink-0 rounded-full bg-background-base-base-300 px-2 py-0.5 text-xs font-semibold tabular-nums text-contrast-base-base-200"
                  aria-label={`${count} items in column`}
                >
                  {count}
                </span>
              )}
            </div>
          </div>
        </header>
        <KanbanDroppableColumnBody
          columnKey={column.key}
          swimlaneKey={swimlaneKey}
          isDragEnabled={isDragEnabled}
        >
          <div
            className={twMerge(
              'mx-[5px] mb-2 mt-1 flex flex-1 min-h-0 flex-col px-0.5',
              gapClassName
            )}
          >
            {items.map((item) => {
              const id = getItemId(item);
              const card = renderCard(item);
              return (
                <div key={id} className="shrink-0">
                  {isDragEnabled ? (
                    <KanbanDraggableCard
                      id={id}
                      columnKey={column.key}
                      swimlaneKey={swimlaneKey}
                    >
                      {card}
                    </KanbanDraggableCard>
                  ) : (
                    card
                  )}
                </div>
              );
            })}
          </div>
        </KanbanDroppableColumnBody>
      </div>
    </section>
  );
}

export default KanbanColumn;

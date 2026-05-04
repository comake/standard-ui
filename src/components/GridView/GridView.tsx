import React, { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

export type GridGapSize =
  | 'none'
  | 'extraSmall'
  | 'small'
  | 'normal'
  | 'large'
  | 'extraLarge';

export interface GridViewProps<TItem> {
  items: TItem[];
  renderItem: (item: TItem, index: number) => ReactNode;
  /** Number of columns. Defaults to 3. */
  columns?: number;
  gapSize?: GridGapSize;
  className?: string;
  emptyState?: ReactNode;
  getItemKey?: (item: TItem, index: number) => string | number;
}

const gapClass: Record<GridGapSize, string> = {
  none: 'gap-0',
  extraSmall: 'gap-1',
  small: 'gap-2',
  normal: 'gap-4',
  large: 'gap-6',
  extraLarge: 'gap-8',
};

const columnClass: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
};

export function GridView<TItem>({
  items,
  renderItem,
  columns = 3,
  gapSize = 'normal',
  className,
  emptyState,
  getItemKey,
}: GridViewProps<TItem>) {
  if (items.length === 0 && emptyState) {
    return <>{emptyState}</>;
  }

  const colsClass = columnClass[columns] ?? 'grid-cols-3';
  const inlineColsStyle =
    columnClass[columns] === undefined
      ? { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }
      : undefined;

  return (
    <div
      className={twMerge('grid', colsClass, gapClass[gapSize], className)}
      style={inlineColsStyle}
    >
      {items.map((item, index) => (
        <React.Fragment key={getItemKey ? getItemKey(item, index) : index}>
          {renderItem(item, index)}
        </React.Fragment>
      ))}
    </div>
  );
}

export default GridView;

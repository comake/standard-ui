import React, { ReactNode } from 'react';
export type GridGapSize = 'none' | 'extraSmall' | 'small' | 'normal' | 'large' | 'extraLarge';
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
export declare function GridView<TItem>({ items, renderItem, columns, gapSize, className, emptyState, getItemKey, }: GridViewProps<TItem>): React.JSX.Element;
export default GridView;

import type { ReactNode } from 'react';
export interface DataTableColumn<TRow extends object> {
    /** Stable column id (unique). */
    id: string;
    /** Header label or renderer. */
    header: ReactNode | ((column: DataTableColumn<TRow>) => ReactNode);
    /** Accessor key on the row. Optional when using `renderCell`. */
    accessor?: keyof TRow;
    /** Custom cell renderer. Receives the row and the column. */
    renderCell?: (row: TRow, column: DataTableColumn<TRow>, rowIndex: number) => ReactNode;
    /** Default cell width in px. */
    size?: number;
    /** Show a vertical divider after this column. */
    showDivider?: boolean;
    /** Sticky column? */
    sticky?: 'left' | 'right';
    /** Optional alignment. */
    align?: 'left' | 'center' | 'right';
}
export interface DataTableClasses {
    root?: string;
    thead?: string;
    tbody?: string;
    tr?: string;
    th?: string;
    td?: string;
}
export type DataTableCellHeight = 'compact' | 'normal' | 'comfortable';

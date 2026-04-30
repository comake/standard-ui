import React, { ReactNode } from 'react';
import type { DataTableCellHeight, DataTableClasses, DataTableColumn } from './types';
export interface DataTableProps<TRow extends object> {
    rows: TRow[];
    columns: DataTableColumn<TRow>[];
    /** Stable id for a row. Defaults to its index. */
    getRowId?: (row: TRow, index: number) => string;
    classes?: DataTableClasses;
    cellHeight?: DataTableCellHeight;
    showVerticalDividers?: boolean;
    stickyHeader?: boolean;
    isAllItemsChecked?: boolean;
    onSelectAllToggle?: (checked: boolean) => void;
    selectedRowIds?: ReadonlySet<string>;
    onRowSelect?: (rowId: string, checked: boolean) => void;
    onRowClick?: (row: TRow, rowIndex: number) => void;
    onOpenRow?: (row: TRow, rowIndex: number) => void;
    emptyState?: ReactNode;
    /** Optional content rendered above all rows but inside the scroll container (e.g., toolbars). */
    topSlot?: ReactNode;
    /** Optional content rendered below the rows (e.g., load more). */
    bottomSlot?: ReactNode;
}
export declare function DataTable<TRow extends object>({ rows, columns, getRowId, classes, cellHeight, showVerticalDividers, stickyHeader, isAllItemsChecked, onSelectAllToggle, selectedRowIds, onRowSelect, onRowClick, onOpenRow, emptyState, topSlot, bottomSlot, }: DataTableProps<TRow>): React.JSX.Element;
export default DataTable;

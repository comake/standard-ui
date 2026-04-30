import React, { ReactNode, useMemo } from 'react';
import { twMerge } from 'tailwind-merge';
import type {
  DataTableCellHeight,
  DataTableClasses,
  DataTableColumn,
} from './types';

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

const cellHeightClass: Record<DataTableCellHeight, string> = {
  compact: 'h-8',
  normal: 'h-10',
  comfortable: 'h-12',
};

function renderHeader<TRow extends object>(column: DataTableColumn<TRow>): ReactNode {
  return typeof column.header === 'function' ? column.header(column) : column.header;
}

function renderCell<TRow extends object>(
  row: TRow,
  column: DataTableColumn<TRow>,
  rowIndex: number
): ReactNode {
  if (column.renderCell) return column.renderCell(row, column, rowIndex);
  if (column.accessor) return row[column.accessor] as ReactNode;
  return null;
}

export function DataTable<TRow extends object>({
  rows,
  columns,
  getRowId = (_row, index) => String(index),
  classes,
  cellHeight = 'normal',
  showVerticalDividers = true,
  stickyHeader = true,
  isAllItemsChecked,
  onSelectAllToggle,
  selectedRowIds,
  onRowSelect,
  onRowClick,
  onOpenRow,
  emptyState,
  topSlot,
  bottomSlot,
}: DataTableProps<TRow>) {
  const showSelection = !!onRowSelect || !!onSelectAllToggle;
  const showOpenRow = !!onOpenRow;

  const colWidths = useMemo(
    () => columns.map((c) => (c.size ? `${c.size}px` : 'minmax(120px, 1fr)')).join(' '),
    [columns]
  );

  const gridStyle: React.CSSProperties = {
    gridTemplateColumns: [
      showSelection ? '40px' : null,
      showOpenRow ? '40px' : null,
      colWidths,
    ]
      .filter(Boolean)
      .join(' '),
  };

  const isEmpty = rows.length === 0;

  return (
    <div
      role="table"
      className={twMerge(
        'data-table flex flex-col min-w-fit overflow-auto',
        classes?.root
      )}
    >
      {topSlot}
      <div
        role="row"
        className={twMerge(
          'data-table__header grid items-center bg-base',
          stickyHeader && 'sticky top-0 z-[1]',
          cellHeightClass[cellHeight],
          classes?.thead
        )}
        style={gridStyle}
      >
        {showSelection && (
          <div role="columnheader" className="px-2">
            <input
              type="checkbox"
              checked={!!isAllItemsChecked}
              onChange={(e) => onSelectAllToggle?.(e.target.checked)}
              aria-label="Select all rows"
            />
          </div>
        )}
        {showOpenRow && <div role="columnheader" />}
        {columns.map((column) => (
          <div
            key={column.id}
            role="columnheader"
            data-align={column.align}
            className={twMerge(
              'data-table__th px-2 truncate',
              showVerticalDividers && 'border-r border-r-gray-200',
              column.align === 'right' && 'text-right',
              column.align === 'center' && 'text-center',
              classes?.th
            )}
          >
            {renderHeader(column)}
          </div>
        ))}
      </div>

      <div role="rowgroup" className={twMerge('data-table__body', classes?.tbody)}>
        {isEmpty
          ? emptyState
          : rows.map((row, rowIndex) => {
              const rowId = getRowId(row, rowIndex);
              const isSelected = selectedRowIds?.has(rowId) ?? false;
              return (
                <div
                  role="row"
                  key={rowId}
                  aria-selected={isSelected}
                  onClick={() => onRowClick?.(row, rowIndex)}
                  className={twMerge(
                    'data-table__row grid items-center hover:bg-core-color-gray-100',
                    cellHeightClass[cellHeight],
                    isSelected && 'selected',
                    classes?.tr
                  )}
                  style={gridStyle}
                >
                  {showSelection && (
                    <div role="cell" className="px-2">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          e.stopPropagation();
                          onRowSelect?.(rowId, e.target.checked);
                        }}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Select row ${rowIndex + 1}`}
                      />
                    </div>
                  )}
                  {showOpenRow && (
                    <div role="cell" className="px-2">
                      <button
                        type="button"
                        aria-label="Open row"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenRow?.(row, rowIndex);
                        }}
                      >
                        &rsaquo;
                      </button>
                    </div>
                  )}
                  {columns.map((column) => (
                    <div
                      role="cell"
                      key={column.id}
                      data-align={column.align}
                      className={twMerge(
                        'data-table__td px-2 truncate',
                        showVerticalDividers && 'border-r border-r-gray-200',
                        column.align === 'right' && 'text-right',
                        column.align === 'center' && 'text-center',
                        classes?.td
                      )}
                    >
                      {renderCell(row, column, rowIndex)}
                    </div>
                  ))}
                </div>
              );
            })}
      </div>
      {bottomSlot}
    </div>
  );
}

export default DataTable;

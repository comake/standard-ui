import React from 'react';
export type KanbanColumnDef = {
    key: string;
    label: string;
    /** Optional override; defaults to the count of items in the column. */
    count?: number;
    /** Optional rendered into the column header, replacing the default count chip. */
    headerAction?: React.ReactNode;
};
export type KanbanSwimlaneDef = {
    key: string;
    label?: string;
};
export type KanbanMoveTarget = {
    columnKey: string;
    swimlaneKey?: string;
};
export interface KanbanBoardProps<TItem> {
    items: TItem[];
    /** Stable id used as the DnD id and react key. */
    getItemId: (item: TItem) => string;
    /** Which column an item belongs in. Return `KANBAN_UNASSIGNED_COLUMN_KEY` for none. */
    getItemColumnKey: (item: TItem) => string;
    /** Optional swimlane partitioning. Omit for a single horizontal strip. */
    getItemSwimlaneKey?: (item: TItem) => string;
    /** Column order + labels. The board does not infer columns. */
    columns: KanbanColumnDef[];
    /** Swimlane order + labels. Required when `getItemSwimlaneKey` is provided. */
    swimlanes?: KanbanSwimlaneDef[];
    renderCard: (item: TItem) => React.ReactNode;
    /** Optional dedicated drag-overlay preview. Defaults to `renderCard`. */
    renderDragPreview?: (item: TItem) => React.ReactNode;
    /** Pass to enable drag-and-drop. */
    onItemMove?: (itemId: string, target: KanbanMoveTarget, source: KanbanMoveTarget) => void | Promise<void>;
    /** When set, each column header shows a Create affordance. */
    onCreateInColumn?: (target: KanbanMoveTarget) => void;
    /** Tailwind class controlling vertical gap between cards in a column. */
    gapClassName?: string;
    className?: string;
    classes?: {
        column?: string;
        columnHeader?: string;
        swimlaneHeader?: string;
    };
}

import React from 'react';
import { KanbanColumnDef } from './types';
export interface KanbanColumnProps<TItem> {
    column: KanbanColumnDef;
    swimlaneKey?: string;
    swimlaneLabel?: string;
    items: TItem[];
    getItemId: (item: TItem) => string;
    renderCard: (item: TItem) => React.ReactNode;
    isDragEnabled: boolean;
    onCreateInColumn?: (target: {
        columnKey: string;
        swimlaneKey?: string;
    }) => void;
    gapClassName: string;
    usingSwimlanes: boolean;
    className?: string;
    headerClassName?: string;
}
declare function KanbanColumn<TItem>(props: KanbanColumnProps<TItem>): React.JSX.Element;
export default KanbanColumn;

import React from 'react';
export type KanbanDraggableCardProps = {
    id: string;
    columnKey: string;
    swimlaneKey?: string;
    children: React.ReactNode;
};
export declare const KanbanDraggableCard: (props: KanbanDraggableCardProps) => React.JSX.Element;
export default KanbanDraggableCard;

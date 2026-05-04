import React from 'react';
export type KanbanDroppableColumnBodyProps = {
    columnKey: string;
    swimlaneKey?: string;
    isDragEnabled: boolean;
    children: React.ReactNode;
};
export declare const KanbanDroppableColumnBody: (props: KanbanDroppableColumnBodyProps) => React.JSX.Element;
export default KanbanDroppableColumnBody;

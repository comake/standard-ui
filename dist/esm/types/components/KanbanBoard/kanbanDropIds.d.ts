import { UniqueIdentifier } from '@dnd-kit/core';
export declare const DROP_ID_PREFIX = "kanban-col:";
export type KanbanDropPayload = {
    columnKey: string;
    swimlaneKey?: string;
};
export declare const buildDropId: (columnKey: string, swimlaneKey?: string) => string;
export declare const parseDropId: (id: UniqueIdentifier) => KanbanDropPayload | null;

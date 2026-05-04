import { useDroppable } from '@dnd-kit/core';
import React from 'react';
import { twMerge } from 'tailwind-merge';
import { buildDropId } from './kanbanDropIds';

export type KanbanDroppableColumnBodyProps = {
  columnKey: string;
  swimlaneKey?: string;
  isDragEnabled: boolean;
  children: React.ReactNode;
};

export const KanbanDroppableColumnBody = (props: KanbanDroppableColumnBodyProps) => {
  const { columnKey, swimlaneKey, isDragEnabled, children } = props;
  const dropId = buildDropId(columnKey, swimlaneKey);
  const { setNodeRef, isOver } = useDroppable({
    id: dropId,
    disabled: !isDragEnabled,
    data: { columnKey, swimlaneKey },
  });

  return (
    <div
      ref={setNodeRef}
      className={twMerge(
        'min-h-[48px] rounded-md transition-colors',
        isDragEnabled &&
          isOver &&
          'bg-brand-primary-500/10 ring-2 ring-inset ring-brand-primary-500/40'
      )}
    >
      {children}
    </div>
  );
};

export default KanbanDroppableColumnBody;

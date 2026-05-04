import { useDraggable } from '@dnd-kit/core';
import React from 'react';
import { twMerge } from 'tailwind-merge';

export type KanbanDraggableCardProps = {
  id: string;
  columnKey: string;
  swimlaneKey?: string;
  children: React.ReactNode;
};

export const KanbanDraggableCard = (props: KanbanDraggableCardProps) => {
  const { id, columnKey, swimlaneKey, children } = props;
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id,
    data: { columnKey, swimlaneKey },
  });

  return (
    <div
      ref={setNodeRef}
      className={twMerge('w-full min-w-0 touch-none', isDragging && 'opacity-40')}
      {...listeners}
      {...attributes}
    >
      {children}
    </div>
  );
};

export default KanbanDraggableCard;
